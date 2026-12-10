// Guarda el WhatsApp del cliente y le envía su dirección de Miami por la API oficial de WhatsApp (Meta).
// Secrets (Supabase → Edge Functions → Secrets): WHATSAPP_TOKEN, WHATSAPP_PHONE_ID
// y opcionales WHATSAPP_TEMPLATE (por defecto "direccion_casillero") y WHATSAPP_LANG ("es").
// Sin esos secrets solo guarda el número y responde sent:false.
import { createClient } from 'jsr:@supabase/supabase-js@2';

// ponytail: copia de WAREHOUSE en src/config/business.js; si cambia la bodega, cambiar aquí también.
const WAREHOUSE = { street: '2610 NW 89th Ct', cityLine: 'Doral, FL 33172-1615', phone: '+1 (786) 360-2816' };

const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

// Igual que toWhatsApp en src/utils/phone.js.
const toWhatsApp = (raw: string) => {
    const s = String(raw ?? '').trim();
    let d = s.replace(/\D/g, '');
    if (!s.startsWith('+') && d.length === 8) d = '507' + d;
    return d.length >= 10 && d.length <= 15 ? d : null;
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

    const { phone } = await req.json().catch(() => ({}));
    const digits = toWhatsApp(phone);
    if (!digits) return json({ error: 'phone' }, 400);

    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: me } = await admin.from('users')
        .select('name, email, locker_id, customer_id, whatsapp_sent_at').eq('id', user.id).single();
    if (!me) return json({ error: 'profile' }, 404);

    await admin.from('users').update({ phone: '+' + digits }).eq('id', user.id);
    if (me.customer_id) await admin.from('customers').update({ phone: '+' + digits }).eq('id', me.customer_id);

    const token = Deno.env.get('WHATSAPP_TOKEN');
    const phoneId = Deno.env.get('WHATSAPP_PHONE_ID');
    if (!token || !phoneId) return json({ saved: true, sent: false, reason: 'not_configured' });
    if (!me.locker_id) return json({ saved: true, sent: false, reason: 'no_locker' });
    // Un envío cada 10 minutos por cliente: nadie usa esto para mandar mensajes a números ajenos en serie.
    if (me.whatsapp_sent_at && Date.now() - new Date(me.whatsapp_sent_at).getTime() < 10 * 60 * 1000) {
        return json({ saved: true, sent: false, reason: 'too_soon' });
    }

    const locker = me.locker_id.replace(/^BOXU(?=\d)/, 'BOXU ');
    const params = [`${me.name || me.email} ${locker}`, WAREHOUSE.street, WAREHOUSE.cityLine, WAREHOUSE.phone]
        .map((text) => ({ type: 'text', text }));
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: digits,
            type: 'template',
            template: {
                name: Deno.env.get('WHATSAPP_TEMPLATE') ?? 'direccion_casillero',
                language: { code: Deno.env.get('WHATSAPP_LANG') ?? 'es' },
                components: [{ type: 'body', parameters: params }],
            },
        }),
    });
    if (!res.ok) {
        console.error('whatsapp', res.status, await res.text());
        return json({ saved: true, sent: false, reason: 'whatsapp_error' });
    }
    await admin.from('users').update({ whatsapp_sent_at: new Date().toISOString() }).eq('id', user.id);
    return json({ saved: true, sent: true });
});
