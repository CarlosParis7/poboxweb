// Envía una oferta por correo a los clientes que aceptan ofertas (users.offers_email).
// Solo admins. Con { test: true } se envía solo al correo del admin y no se registra.
// Secrets: RESEND_API_KEY y RESEND_OFFERS_FROM (ej. "Urban Box <ofertas@news.urbanboxlogistic.com>");
// si no hay RESEND_OFFERS_FROM usa RESEND_FROM.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const SITE = 'https://www.urbanboxlogistic.com';
const UNSUB = `${Deno.env.get('SUPABASE_URL')}/functions/v1/unsubscribe`; // baja en un clic (cliente de correo)
const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

type Offer = { subject: string; title: string; body: string; cta_label?: string; cta_url?: string };

const html = (o: Offer, name: string, unsub: string) => `
<div style="font-family:Arial,Helvetica,sans-serif;background:#f4f6fb;padding:32px 16px">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e8f0">
    <div style="padding:26px 28px 0">
      <img src="${SITE}/logo.png" alt="Urban Box" width="160" style="display:block;width:160px;height:auto" />
    </div>
    <div style="padding:22px 28px 30px;color:#0B223D">
      <p style="margin:0 0 8px;font-size:15px;color:#475069">Hola, ${esc(name)}</p>
      <h1 style="margin:0 0 14px;font-size:26px;line-height:1.2">${esc(o.title)}</h1>
      <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#33475b">${esc(o.body).replace(/\n/g, '<br>')}</p>
      ${o.cta_url ? `<a href="${esc(o.cta_url)}" style="display:inline-block;background:#177EF9;color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;padding:14px 26px;border-radius:12px">${esc(o.cta_label || 'Ver oferta')}</a>` : ''}
    </div>
    <div style="padding:18px 28px;border-top:1px solid #eef1f6;font-size:12px;line-height:1.6;color:#8a91a6">
      Recibes este correo porque tienes un casillero en Urban Box.
      <a href="${unsub}" style="color:#8a91a6">No quiero recibir ofertas</a>
    </div>
  </div>
</div>`;

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') return json({ ok: true });
    if (req.method !== 'POST') return json({ error: 'method' }, 405);

    const url = Deno.env.get('SUPABASE_URL')!;
    const asUser = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
        global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    });
    const { data: { user } } = await asUser.auth.getUser();
    if (!user) return json({ error: 'auth' }, 401);

    const db = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: me } = await db.from('users').select('role, company_id, email, name, unsub_token').eq('id', user.id).single();
    if (me?.role !== 'admin') return json({ error: 'forbidden' }, 403);

    const o: Offer & { test?: boolean } = await req.json().catch(() => ({}));
    const len = (s: unknown, min: number, max: number) => typeof s === 'string' && s.trim().length >= min && s.length <= max;
    if (!len(o.subject, 3, 120) || !len(o.title, 3, 120) || !len(o.body, 3, 2000)) return json({ error: 'fields' }, 400);
    if (o.cta_url && !/^https:\/\/\S+$/.test(o.cta_url)) return json({ error: 'url' }, 400);
    if (o.cta_label && o.cta_label.length > 40) return json({ error: 'fields' }, 400);

    const key = Deno.env.get('RESEND_API_KEY');
    const from = Deno.env.get('RESEND_OFFERS_FROM') ?? Deno.env.get('RESEND_FROM');
    if (!key || !from) return json({ configured: false });

    const people = o.test
        ? [me]
        : (await db.from('users').select('email, name, unsub_token')
            .eq('company_id', me.company_id).eq('role', 'client').eq('offers_email', true).not('email', 'is', null)).data ?? [];

    let sent = 0;
    // ponytail: envío en serie de lotes de 100 dentro de la función; con miles de clientes, pasar a una cola.
    for (let i = 0; i < people.length; i += 100) {
        const batch = people.slice(i, i + 100).map((p: any) => {
            return {
                from, to: p.email,
                subject: o.test ? `[Prueba] ${o.subject}` : o.subject,
                html: html(o, String(p.name || '').split(' ')[0] || 'cliente', `${SITE}/baja?t=${p.unsub_token}`),
                headers: { 'List-Unsubscribe': `<${UNSUB}?t=${p.unsub_token}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
            };
        });
        const r = await fetch('https://api.resend.com/emails/batch', {
            method: 'POST',
            headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(batch),
        });
        if (r.ok) sent += batch.length; else console.error('resend', r.status, await r.text());
    }

    if (!o.test) {
        await db.from('offer_campaigns').insert({
            company_id: me.company_id, created_by: user.id, sent_count: sent,
            subject: o.subject, title: o.title, body: o.body, cta_label: o.cta_label || null, cta_url: o.cta_url || null,
        });
    }
    return json({ configured: true, sent, total: people.length });
});
