import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Field, inputClass } from '../../components/AdminModal';
import { sendOffer, fetchOfferCampaigns, countOfferRecipients } from '../../data/supabaseData';
import { STORES } from '../../config/stores';

const SITE = 'https://www.urbanboxlogistic.com';
const empty = { subject: '', title: '', body: '', cta_label: '', cta_url: '' };
const date = (d) => new Date(d).toLocaleDateString('es-PA', { day: 'numeric', month: 'short', year: 'numeric' });

// Vista previa con el mismo diseño del correo que arma la función send-offer.
const Preview = ({ o, name }) => (
    <div className="rounded-2xl bg-[#f4f6fb] p-4 sm:p-6">
        <div className="mx-auto max-w-[560px] overflow-hidden rounded-2xl border border-[#e5e8f0] bg-white text-left">
            <div className="px-7 pt-6"><img src="/logo.png" alt="Urban Box" className="w-[160px]" /></div>
            <div className="px-7 pt-5 pb-7 text-[#0B223D]">
                <p className="text-[15px] text-[#475069]">Hola, {name}</p>
                <h2 className="mt-2 text-[26px] font-bold leading-tight break-words">{o.title || 'Título de la oferta'}</h2>
                <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-[#33475b] break-words">{o.body || 'Escribe el mensaje a la izquierda.'}</p>
                {o.cta_url && <span className="mt-6 inline-block rounded-xl bg-[#177EF9] px-6 py-3.5 text-[15px] font-bold text-white">{o.cta_label || 'Ver oferta'}</span>}
            </div>
            <div className="border-t border-[#eef1f6] px-7 py-4 text-xs leading-relaxed text-[#8a91a6]">
                Recibes este correo porque tienes un casillero en Urban Box. <span className="underline">No quiero recibir ofertas</span>
            </div>
        </div>
    </div>
);

const Offers = () => {
    const { profile, user } = useAuth();
    const [o, setO] = useState(empty);
    const [count, setCount] = useState(null);
    const [history, setHistory] = useState([]);
    const [busy, setBusy] = useState(null); // 'test' | 'send'
    const [msg, setMsg] = useState(null);

    const load = () => {
        fetchOfferCampaigns().then(setHistory);
        if (profile?.company_id) countOfferRecipients(profile.company_id).then(setCount);
    };
    useEffect(load, [profile?.company_id]);

    const set = (k) => (e) => setO({ ...o, [k]: e.target.value });
    const pickStore = (s) => setO({ ...o, cta_label: `Comprar en ${s.name}`, cta_url: `${SITE}/envios/${s.slug}` });

    const submit = async (test) => {
        setMsg(null);
        if (o.cta_url && !/^https:\/\/\S+$/.test(o.cta_url)) return setMsg({ error: true, text: 'El enlace del botón debe empezar con https://' });
        if (!test && !window.confirm(`¿Enviar "${o.subject}" a ${count} cliente${count === 1 ? '' : 's'}?`)) return;
        setBusy(test ? 'test' : 'send');
        try {
            const r = await sendOffer({ ...o, test });
            if (!r.configured) setMsg({ error: true, text: 'Falta configurar el envío de correos (Resend) en Supabase. Nada se envió.' });
            else if (test) setMsg({ text: r.sent ? `Prueba enviada a ${profile.email || user?.email}.` : 'No se pudo enviar la prueba. Revisa la configuración de Resend.', error: !r.sent });
            else { setMsg({ text: `Enviada a ${r.sent} de ${r.total} clientes.`, error: r.sent < r.total }); setO(empty); load(); }
        } catch {
            setMsg({ error: true, text: 'No se pudo enviar. Intenta de nuevo.' });
        } finally {
            setBusy(null);
        }
    };

    const ready = o.subject.trim().length >= 3 && o.title.trim().length >= 3 && o.body.trim().length >= 3;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-1">Ofertas por correo</h1>
                <p className="text-text-muted">
                    Llega a {count ?? '…'} cliente{count === 1 ? '' : 's'} que aceptan ofertas. Cada correo trae su enlace para darse de baja.
                </p>
            </div>

            <div className="grid gap-8 xl:grid-cols-2">
                <form onSubmit={(e) => { e.preventDefault(); submit(false); }} className="space-y-5">
                    <Field label="Asunto" htmlFor="of-subject" hint="Lo primero que ven en su bandeja.">
                        <input id="of-subject" maxLength={120} value={o.subject} onChange={set('subject')} className={inputClass} placeholder="Envío a $1.99 la libra este fin de semana" />
                    </Field>
                    <Field label="Título" htmlFor="of-title">
                        <input id="of-title" maxLength={120} value={o.title} onChange={set('title')} className={inputClass} placeholder="Black Friday con envío rebajado" />
                    </Field>
                    <Field label="Mensaje" htmlFor="of-body">
                        <textarea id="of-body" rows={6} maxLength={2000} value={o.body} onChange={set('body')} className={inputClass} placeholder="Todo lo que llegue a Miami entre el viernes y el lunes viaja a $1.99 la libra." />
                    </Field>
                    <div className="grid gap-5 sm:grid-cols-[1fr_1.4fr]">
                        <Field label="Texto del botón" htmlFor="of-cta-label">
                            <input id="of-cta-label" maxLength={40} value={o.cta_label} onChange={set('cta_label')} className={inputClass} placeholder="Ver oferta" />
                        </Field>
                        <Field label="Enlace del botón" htmlFor="of-cta-url" hint="Opcional. Sin enlace, el correo va sin botón.">
                            <input id="of-cta-url" type="url" value={o.cta_url} onChange={set('cta_url')} className={inputClass} placeholder="https://…" />
                        </Field>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <span className="text-sm text-text-muted mr-1 self-center">Enlazar a</span>
                        {STORES.map((s) => (
                            <button key={s.slug} type="button" onClick={() => pickStore(s)}
                                className="px-3 py-1.5 rounded-lg border border-white/10 text-sm text-white/80 hover:text-white hover:border-primary/60">
                                {s.name}
                            </button>
                        ))}
                    </div>

                    {msg && <p role={msg.error ? 'alert' : 'status'} className={`text-sm ${msg.error ? 'text-danger' : 'text-success'}`}>{msg.text}</p>}

                    <div className="flex flex-col sm:flex-row gap-3">
                        <button type="button" disabled={!ready || busy} onClick={() => submit(true)}
                            className="px-5 py-3 rounded-xl border border-white/15 text-white font-semibold hover:bg-white/5 disabled:opacity-40 flex items-center justify-center gap-2">
                            {busy === 'test' && <Loader2 size={16} className="animate-spin" />} Enviarme una prueba
                        </button>
                        <button type="submit" disabled={!ready || busy || !count}
                            className="px-5 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold disabled:opacity-40 flex items-center justify-center gap-2">
                            {busy === 'send' && <Loader2 size={16} className="animate-spin" />} Enviar a {count ?? '…'} cliente{count === 1 ? '' : 's'}
                        </button>
                    </div>
                </form>

                <div>
                    <p className="text-sm text-text-muted mb-3">Así se ve</p>
                    <Preview o={o} name="María" />
                </div>
            </div>

            {history.length > 0 && (
                <div>
                    <h2 className="text-lg font-bold text-white mb-3">Enviadas</h2>
                    <ul className="divide-y divide-white/5 rounded-2xl border border-white/10">
                        {history.map((h) => (
                            <li key={h.id} className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
                                <span className="text-white truncate">{h.subject}</span>
                                <span className="text-text-muted shrink-0">{h.sent_count} enviados, {date(h.created_at)}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Offers;
