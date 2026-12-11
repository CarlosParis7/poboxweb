import { useCallback, useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { fetchAuthorizedPeople, createAuthorizedPerson, deleteAuthorizedPerson } from '../../data/supabaseData';
import { input, btnPrimary, btnGhost, linkBtn, Label, Note } from './ui';
import useScrollLock from '../../hooks/useScrollLock';
import { useT } from '../../i18n/prefs';

const SITE = 'https://www.urbanboxlogistic.com';
export const authorizedUrl = (code) => `${SITE}/app/autorizado/${code}`;

// El QR abre la ficha del autorizado en el panel del admin (la RLS solo deja verla al personal).
const QrCard = ({ person, locker, onClose }) => {
    const [src, setSrc] = useState(null);
    const t = useT();
    useScrollLock(true);
    useEffect(() => {
        import('qrcode').then((QR) => QR.toDataURL(authorizedUrl(person.code), { width: 520, margin: 1, color: { dark: '#0B223D', light: '#FFFFFF' } })).then(setSrc);
    }, [person.code]);
    useEffect(() => {
        const esc = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', esc);
        return () => window.removeEventListener('keydown', esc);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-labelledby="qr-title" onClick={onClose}>
            <div className="relative w-full max-w-sm rounded-3xl bg-[#F4F7FB] text-[#0B223D] p-7" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} aria-label={t('Cerrar')} className="absolute top-4 right-4 p-1.5 rounded-lg text-[#0B223D]/50 hover:text-[#0B223D] hover:bg-black/5"><X size={18} /></button>
                <p className="text-sm font-semibold text-[#177EF9]">{t('Autorizado por {locker}', { locker })}</p>
                <h3 id="qr-title" className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] pr-8">{person.name}</h3>
                <p className="text-sm text-[#475069]">{t('Cédula o pasaporte')} {person.id_number}</p>
                <div className="mt-5 aspect-square rounded-2xl bg-snow p-3 flex items-center justify-center">
                    {src ? <img src={src} alt={t('Código QR de {name}', person)} className="w-full h-full" /> : <Loader2 className="animate-spin text-[#177EF9]" />}
                </div>
                <p className="mt-4 text-sm text-[#475069] leading-relaxed">{t('Envíale esta imagen. Al retirar, muestra el código y su documento.')}</p>
                {src && (
                    <a href={src} download={`autorizado-${person.name.replace(/\s+/g, '-').toLowerCase()}.png`}
                        className="mt-4 block text-center bg-[#0B223D] hover:bg-[#123459] text-snow font-bold py-3.5 rounded-xl transition-colors">
                        {t('Descargar código')}
                    </a>
                )}
            </div>
        </div>
    );
};

const Authorized = ({ profile, locker }) => {
    const [list, setList] = useState(null);
    const [adding, setAdding] = useState(false);
    const [f, setF] = useState({ name: '', id_number: '', phone: '' });
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState(null);
    const [qr, setQr] = useState(null);
    const t = useT();

    const load = useCallback(() => fetchAuthorizedPeople(profile.id).then(setList).catch(() => setList([])), [profile.id]);
    useEffect(() => { load(); }, [load]);
    const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        if (f.name.trim().length < 2 || f.id_number.trim().length < 4) return setMsg({ error: true, text: 'Escribe el nombre y la cédula o pasaporte.' });
        setSaving(true); setMsg(null);
        try {
            await createAuthorizedPerson({ name: f.name.trim(), id_number: f.id_number.trim(), phone: f.phone.trim() || null });
            setF({ name: '', id_number: '', phone: '' }); setAdding(false);
            await load();
        } catch {
            setMsg({ error: true, text: 'No se pudo agregar. Intenta de nuevo.' });
        } finally { setSaving(false); }
    };
    const remove = async (p) => {
        if (!window.confirm(t('¿Quitar a {name}? Su código QR deja de servir.', p))) return;
        try { await deleteAuthorizedPerson(p.id); await load(); } catch { setMsg({ error: true, text: 'No se pudo quitar.' }); }
    };

    if (list === null) return <Loader2 className="animate-spin text-primary" />;
    return (
        <div className="space-y-4">
            {list.length === 0 && !adding && <p className="text-text-muted">{t('Nadie más puede retirar tus paquetes por ahora.')}</p>}
            {list.length > 0 && (
                <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {list.map((p) => (
                        <li key={p.id} className="py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold text-white">{p.name}</p>
                                <p className="text-sm text-text-muted">{t('Cédula o pasaporte')} {p.id_number}{p.phone ? `, ${p.phone}` : ''}</p>
                            </div>
                            <div className="flex gap-4 shrink-0">
                                <button onClick={() => setQr(p)} className={linkBtn}>{t('Ver código QR')}</button>
                                <button onClick={() => remove(p)} className="text-sm font-semibold text-white/50 hover:text-danger">{t('Quitar')}</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {adding ? (
                <form onSubmit={submit} className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <Label htmlFor="au-name">Nombre completo</Label>
                            <input id="au-name" required maxLength={80} autoFocus value={f.name} onChange={set('name')} className={input} />
                        </div>
                        <div>
                            <Label htmlFor="au-id">Cédula o pasaporte</Label>
                            <input id="au-id" required maxLength={30} value={f.id_number} onChange={set('id_number')} className={input} placeholder="8-888-8888" />
                        </div>
                        <div>
                            <Label htmlFor="au-phone" optional>Teléfono</Label>
                            <input id="au-phone" type="tel" maxLength={20} value={f.phone} onChange={set('phone')} className={input} />
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <button type="submit" disabled={saving} className={btnPrimary}>{saving && <Loader2 size={16} className="animate-spin" />} {t('Autorizar')}</button>
                        <button type="button" onClick={() => { setAdding(false); setMsg(null); }} className={btnGhost}>{t('Cancelar')}</button>
                    </div>
                </form>
            ) : (
                <button onClick={() => setAdding(true)} className={btnGhost}>{t('Autorizar a alguien')}</button>
            )}
            <Note msg={msg} />
            {qr && <QrCard person={qr} locker={locker} onClose={() => setQr(null)} />}
        </div>
    );
};

export default Authorized;
