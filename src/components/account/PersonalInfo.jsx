import { useRef, useState } from 'react';
import { Camera, Loader2 } from 'lucide-react';
import { updateMyProfile, uploadAvatar, saveWhatsApp } from '../../data/supabaseData';
import { toWhatsApp } from '../../utils/phone';
import { input, btnPrimary, linkBtn, Label, Note } from './ui';
import { useT } from '../../i18n/prefs';

const initials = (name = '') => name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'UB';

const Avatar = ({ profile, name, onSaved }) => {
    const file = useRef(null);
    const t = useT();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const pick = async (e) => {
        const f = e.target.files?.[0];
        e.target.value = '';
        if (!f) return;
        if (!f.type.startsWith('image/')) return setError('Elige una imagen.');
        setBusy(true); setError(null);
        try { await uploadAvatar(profile.id, f); await onSaved(); } catch { setError('No se pudo subir la foto.'); } finally { setBusy(false); }
    };
    return (
        <div className="flex items-center gap-5">
            <button type="button" onClick={() => file.current.click()} disabled={busy} aria-label={t('Cambiar foto de perfil')}
                className="group relative h-20 w-20 shrink-0 rounded-full overflow-hidden bg-primary text-2xl font-bold text-snow">
                {profile?.avatar_url
                    ? <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
                    : <span className="flex h-full w-full items-center justify-center">{initials(name)}</span>}
                <span className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    {busy ? <Loader2 className="animate-spin" size={22} /> : <Camera size={22} />}
                </span>
            </button>
            <div>
                <button type="button" onClick={() => file.current.click()} disabled={busy} className={linkBtn}>
                    {t(profile?.avatar_url ? 'Cambiar foto' : 'Subir una foto')}
                </button>
                <p className="mt-1 text-sm text-text-muted">{t(error || 'Así te reconocemos al retirar en sucursal.')}</p>
            </div>
            <input ref={file} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={pick} />
        </div>
    );
};

const WhatsApp = ({ phone, onSaved }) => {
    const [editing, setEditing] = useState(false);
    const [value, setValue] = useState('');
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState(null);
    const t = useT();
    const submit = async () => {
        const digits = toWhatsApp(value);
        if (!digits) return setMsg({ error: true, text: 'Escribe el número completo, por ejemplo 6123-4567.' });
        setSaving(true); setMsg(null);
        try {
            const data = await saveWhatsApp(digits);
            await onSaved();
            setEditing(false);
            setMsg({ text: data.sent ? 'Guardado. Te enviamos tu dirección por WhatsApp.' : 'Número guardado.' });
        } catch (err) {
            setMsg({ error: true, text: err.message === 'session' ? 'Tu sesión expiró. Cierra sesión y vuelve a entrar.' : 'No pudimos guardarlo. Intenta de nuevo.' });
        } finally { setSaving(false); }
    };
    return (
        <div>
            <Label htmlFor="acc-wa">WhatsApp</Label>
            {editing ? (
                <div className="flex gap-2">
                    <input id="acc-wa" type="tel" inputMode="tel" autoComplete="tel" autoFocus value={value}
                        onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), submit())}
                        placeholder="6123-4567" className={input} />
                    <button type="button" onClick={submit} disabled={saving} className={`${btnPrimary} px-4`}>
                        {saving ? <Loader2 size={16} className="animate-spin" /> : t('Guardar')}
                    </button>
                </div>
            ) : (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3">
                    <span className={phone ? 'text-white' : 'text-text-faint'}>{phone || t('Sin número')}</span>
                    <button type="button" onClick={() => { setValue(phone || ''); setMsg(null); setEditing(true); }} className={linkBtn}>
                        {t(phone ? 'Cambiar' : 'Agregar')}
                    </button>
                </div>
            )}
            <div className="mt-1.5"><Note msg={msg} /></div>
        </div>
    );
};

const PersonalInfo = ({ profile, email, onSaved }) => {
    const [f, setF] = useState({
        name: profile?.name || '',
        company_name: profile?.company_name || '',
        tax_id: profile?.tax_id || '',
        tax_dv: profile?.tax_dv || '',
    });
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState(null);
    const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
    const t = useT();

    const submit = async (e) => {
        e.preventDefault();
        if (f.name.trim().length < 2) return setMsg({ error: true, text: 'Escribe tu nombre completo.' });
        setSaving(true); setMsg(null);
        try {
            await updateMyProfile(profile.id, {
                name: f.name.trim(),
                company_name: f.company_name.trim() || null,
                tax_id: f.tax_id.trim() || null,
                tax_dv: f.tax_dv.trim() || null,
            });
            await onSaved();
            setMsg({ text: 'Cambios guardados.' });
        } catch {
            setMsg({ error: true, text: 'No se pudo guardar. Intenta de nuevo.' });
        } finally { setSaving(false); }
    };

    return (
        <div className="space-y-8">
            <Avatar profile={profile} name={f.name} onSaved={onSaved} />

            <form onSubmit={submit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <Label htmlFor="acc-name">Nombre completo</Label>
                        <input id="acc-name" maxLength={80} autoComplete="name" value={f.name} onChange={set('name')} className={input} />
                        <p className="mt-1.5 text-xs text-text-faint">{t('Es el que va en la etiqueta junto a tu casillero.')}</p>
                    </div>
                    <div>
                        <Label htmlFor="acc-email">Correo</Label>
                        <input id="acc-email" value={email} disabled className={input} />
                    </div>
                </div>

                <fieldset className="pt-2">
                    <legend className="text-white font-semibold">{t('Datos para tu factura')}</legend>
                    <p className="mt-1 mb-4 text-sm text-text-muted">{t('Solo si necesitas la factura a nombre de una empresa o con tu RUC.')}</p>
                    <div className="grid gap-5 sm:grid-cols-[1fr_1fr_90px]">
                        <div>
                            <Label htmlFor="acc-company" optional>Empresa</Label>
                            <input id="acc-company" maxLength={120} autoComplete="organization" value={f.company_name} onChange={set('company_name')} className={input} placeholder={t('Mi Tienda, S.A.')} />
                        </div>
                        <div>
                            <Label htmlFor="acc-ruc" optional>RUC o cédula</Label>
                            <input id="acc-ruc" maxLength={30} value={f.tax_id} onChange={set('tax_id')} className={input} placeholder="8-888-8888" />
                        </div>
                        <div>
                            <Label htmlFor="acc-dv" optional>DV</Label>
                            <input id="acc-dv" maxLength={4} inputMode="numeric" value={f.tax_dv} onChange={set('tax_dv')} className={input} placeholder="00" />
                        </div>
                    </div>
                </fieldset>

                <div className="flex flex-wrap items-center gap-4">
                    <button type="submit" disabled={saving} className={btnPrimary}>
                        {saving && <Loader2 size={16} className="animate-spin" />} {t('Guardar cambios')}
                    </button>
                    <Note msg={msg} />
                </div>
            </form>

            <div className="max-w-md">
                <WhatsApp phone={profile?.phone} onSaved={onSaved} />
            </div>
        </div>
    );
};

export default PersonalInfo;
