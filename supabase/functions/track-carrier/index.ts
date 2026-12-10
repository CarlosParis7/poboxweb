// Estado del transportista (UPS, FedEx, USPS, Amazon…) de las prealertas del cliente, vía 17TRACK API v2.2.
// Secret (Supabase → Edge Functions → Secrets): TRACK17_KEY. Sin él responde configured:false.
// Cada guía se registra una vez en 17TRACK (gasta cupo) y luego se consulta como mucho cada 30 min.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const API = 'https://api.17track.net/track/v2.2';
const STALE_MS = 30 * 60 * 1000;
const DONE = new Set(['Delivered', 'Expired']);

const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const call = async (key: string, path: string, numbers: string[]) => {
    const res = await fetch(`${API}/${path}`, {
        method: 'POST',
        headers: { '17token': key, 'Content-Type': 'application/json' },
        body: JSON.stringify(numbers.map(number => ({ number }))),
    });
    if (!res.ok) throw new Error(`17track ${path} ${res.status}`);
    return res.json();
};

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') return json({ ok: true });
    if (req.method !== 'POST') return json({ error: 'method' }, 405);

    const url = Deno.env.get('SUPABASE_URL')!;
    const asUser = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
        global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    });
    const { data: { user } } = await asUser.auth.getUser();
    if (!user) return json({ error: 'auth' }, 401);

    const key = Deno.env.get('TRACK17_KEY');
    if (!key) return json({ configured: false, updated: 0 });

    // RLS: el cliente solo ve sus propias prealertas y paquetes.
    const { data: alerts } = await asUser.from('prealerts').select('id, tracking_number, carrier_status, checked_at');
    const { data: pkgs } = await asUser.from('packages').select('tracking_number');
    const arrived = new Set((pkgs ?? []).map(p => p.tracking_number.toUpperCase()));
    const now = Date.now();
    const due = (alerts ?? []).filter(a =>
        !arrived.has(a.tracking_number.toUpperCase()) &&
        !DONE.has(a.carrier_status ?? '') &&
        (!a.checked_at || now - Date.parse(a.checked_at) > STALE_MS),
    ).slice(0, 40); // 40 por llamada es el máximo de 17TRACK
    if (!due.length) return json({ configured: true, updated: 0 });

    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    try {
        const fresh = due.filter(a => !a.checked_at).map(a => a.tracking_number);
        if (fresh.length) await call(key, 'register', fresh); // "ya registrada" llega en rejected: se ignora

        const info = await call(key, 'gettrackinfo', due.map(a => a.tracking_number));
        const byNumber = new Map((info?.data?.accepted ?? []).map((r: any) => [String(r.number).toUpperCase(), r]));

        await Promise.all(due.map(a => {
            const t: any = byNumber.get(a.tracking_number.toUpperCase());
            const ti = t?.track_info;
            const provider = ti?.tracking?.providers?.[0];
            const events = (provider?.events ?? []).slice(0, 30).map((e: any) => ({
                time: e.time_iso ?? e.time_utc ?? null,
                description: e.description ?? '',
                location: e.location ?? '',
            }));
            return admin.from('prealerts').update({
                checked_at: new Date().toISOString(),
                ...(ti ? {
                    carrier_status: ti.latest_status?.status ?? 'NotFound',
                    carrier: provider?.provider?.name ?? null,
                    carrier_events: events,
                } : {}),
            }).eq('id', a.id);
        }));
        return json({ configured: true, updated: due.length });
    } catch (e) {
        console.error(e);
        return json({ configured: true, error: 'carrier' }, 502);
    }
});
