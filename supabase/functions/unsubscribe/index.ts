// Baja de ofertas por correo. Sin JWT: el token secreto de cada cliente (users.unsub_token) es la llave.
// POST ?t=TOKEN (botón "cancelar suscripción" del cliente de correo, RFC 8058)
// o POST { t, on } desde la página /baja de la web. Solo cambia users.offers_email.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') return json({ ok: true });
    if (req.method !== 'POST') return json({ error: 'method' }, 405);
    const body = req.headers.get('content-type')?.includes('application/json') ? await req.json().catch(() => ({})) : {};
    const t = new URL(req.url).searchParams.get('t') ?? body.t;
    if (!/^[0-9a-f-]{36}$/i.test(String(t))) return json({ error: 'token' }, 400);

    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data } = await db.from('users').update({ offers_email: body.on === true }).eq('unsub_token', t).select('id');
    return data?.length ? json({ ok: true, on: body.on === true }) : json({ error: 'token' }, 404);
});
