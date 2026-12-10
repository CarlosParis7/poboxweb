// Aviso al cliente cuando su paquete cambia de estado. La llama el trigger packages_notify (pg_net).
// Sin JWT: solo recibe el id y vuelve a leer el paquete; si el estado ya se avisó, no hace nada.
// Secrets opcionales (Supabase → Edge Functions → Secrets):
//   Correo:   RESEND_API_KEY y RESEND_FROM (ej. "Urban Box <avisos@tudominio.com>")
//   WhatsApp: WHATSAPP_TOKEN, WHATSAPP_PHONE_ID y WHATSAPP_STATUS_TEMPLATE (por defecto "estado_paquete")
import { createClient } from 'jsr:@supabase/supabase-js@2';

const SITE = 'https://www.urbanboxlogistic.com';
const TEXT: Record<string, [string, string]> = {
    'En Miami': ['Tu paquete llegó a Miami', 'Ya está en nuestra bodega de Doral y sale en el próximo vuelo a Panamá.'],
    'En Tránsito': ['Tu paquete va en vuelo', 'Salió de Miami y viene camino a Panamá.'],
    'En Aduana': ['Tu paquete está en aduana', 'Llegó a Panamá y estamos haciendo el trámite de aduana.'],
    'Listo para Retiro': ['Tu paquete está listo', 'Ya puedes pasar a retirarlo.'],
    'Entregado': ['Paquete entregado', 'Gracias por enviar con Urban Box.'],
};

const html = (name: string, title: string, body: string, tracking: string, what: string) => `
<div style="font-family:Arial,sans-serif;background:#050C17;padding:32px 16px">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden">
    <div style="background:#0B223D;color:#fff;padding:20px 28px;font-weight:800;letter-spacing:.5px">URBAN BOX</div>
    <div style="padding:28px;color:#0B223D">
      <p style="margin:0 0 6px;font-size:15px">Hola, ${name}</p>
      <h1 style="margin:0 0 12px;font-size:24px">${title}</h1>
      <p style="margin:0 0 20px;font-size:15px;line-height:1.5;color:#33475b">${body}</p>
      <p style="margin:0 0 4px;font-size:13px;color:#6b7c93">${what}</p>
      <p style="margin:0 0 24px;font-family:monospace;font-size:14px">${tracking}</p>
      <a href="${SITE}/client/packages?q=${encodeURIComponent(tracking)}" style="display:inline-block;background:#177EF9;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:10px">Ver mi paquete</a>
    </div>
  </div>
</div>`;
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

Deno.serve(async (req) => {
    if (req.method !== 'POST') return new Response('method', { status: 405 });
    const { package_id } = await req.json().catch(() => ({}));
    if (typeof package_id !== 'string') return new Response('id', { status: 400 });

    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: p } = await db.from('packages')
        .select('id, status, notified_status, tracking_number, description, customer_id, customers(name, email, phone)')
        .eq('id', package_id).maybeSingle();
    const c: any = p?.customers;
    if (!p || !c || p.status === p.notified_status || !TEXT[p.status]) return new Response('skip');

    // Marcar primero: si dos llamadas llegan juntas, solo una gana y se avisa una vez.
    const { data: won } = await db.from('packages').update({ notified_status: p.status })
        .eq('id', p.id).eq('status', p.status).or(`notified_status.is.null,notified_status.neq."${p.status}"`).select('id');
    if (!won?.length) return new Response('skip');

    const [title, body] = TEXT[p.status];
    const firstRaw = String(c.name ?? '').split(' ')[0] || 'cliente';
    const first = esc(firstRaw);
    const what = esc(p.description || 'Paquete');
    const sent: string[] = [];
    // Canales que el cliente eligió en Mi Cuenta (sin cuenta vinculada: ambos).
    const { data: prefs } = await db.from('users').select('notify_email, notify_whatsapp').eq('customer_id', p.customer_id).limit(1).maybeSingle();
    const byEmail = prefs?.notify_email !== false, byWhatsApp = prefs?.notify_whatsapp !== false;

    const resend = Deno.env.get('RESEND_API_KEY'), from = Deno.env.get('RESEND_FROM');
    if (byEmail && resend && from && c.email) {
        const r = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${resend}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ from, to: c.email, subject: `${title}: ${p.description || p.tracking_number}`, html: html(first, title, body, esc(p.tracking_number), what) }),
        });
        if (r.ok) sent.push('email'); else console.error('resend', r.status, await r.text());
    }

    const wa = Deno.env.get('WHATSAPP_TOKEN'), phoneId = Deno.env.get('WHATSAPP_PHONE_ID');
    const to = String(c.phone ?? '').replace(/\D/g, '');
    if (byWhatsApp && wa && phoneId && to.length >= 10) {
        const r = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${wa}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                messaging_product: 'whatsapp', to, type: 'template',
                template: {
                    name: Deno.env.get('WHATSAPP_STATUS_TEMPLATE') ?? 'estado_paquete',
                    language: { code: Deno.env.get('WHATSAPP_LANG') ?? 'es' },
                    components: [{ type: 'body', parameters: [firstRaw, p.description || p.tracking_number, title].map(text => ({ type: 'text', text })) }],
                },
            }),
        });
        if (r.ok) sent.push('whatsapp'); else console.error('whatsapp', r.status, await r.text());
    }
    return new Response(JSON.stringify({ sent }), { headers: { 'Content-Type': 'application/json' } });
});
