import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, X } from 'lucide-react';
import { supabase } from '../../config/supabase';
import { updateMyProfile } from '../../data/supabaseData';
import { input, btnPrimary, btnGhost, Label, Note, Switch } from './ui';
import useScrollLock from '../../hooks/useScrollLock';
import { usePrefs } from '../../i18n/prefs';

// ── Avisos ──
export const Notifications = ({ profile, onSaved }) => {
    const [error, setError] = useState(null);
    const [busy, setBusy] = useState(null);
    const { t } = usePrefs();
    const rows = [
        ['notify_email', 'Estado de mis paquetes por correo', 'Cuando llega a Miami, sale en vuelo, pasa aduana y está listo.'],
        ['notify_whatsapp', 'Estado de mis paquetes por WhatsApp', profile?.phone ? t('Al {phone}.', profile) : 'Agrega tu WhatsApp en Información personal.'],
        ['offers_email', 'Ofertas por correo', 'Promociones de envío, pocas veces al mes.'],
    ];
    const toggle = async (key, on) => {
        setBusy(key); setError(null);
        try { await updateMyProfile(profile.id, { [key]: on }); await onSaved(); } catch { setError(t('No se pudo guardar. Intenta de nuevo.')); } finally { setBusy(null); }
    };
    return (
        <div>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {rows.map(([key, title, text]) => (
                    <li key={key} className="py-4 flex items-center justify-between gap-6">
                        <div>
                            <p className="font-semibold text-white">{t(title)}</p>
                            <p className="text-sm text-text-muted">{t(text)}</p>
                        </div>
                        <Switch label={t(title)} on={profile?.[key] !== false} onChange={(on) => toggle(key, on)}
                            disabled={busy === key || (key === 'notify_whatsapp' && !profile?.phone)} />
                    </li>
                ))}
            </ul>
            {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
        </div>
    );
};

// ── Seguridad ──
const PasswordModal = ({ onClose }) => {
    const [busy, setBusy] = useState(false);
    const [msg, setMsg] = useState(null);
    const { t } = usePrefs();
    useScrollLock(true);
    const submit = async (e) => {
        e.preventDefault();
        const { password, confirm } = Object.fromEntries(new FormData(e.currentTarget));
        if (password.length < 8) return setMsg({ error: true, text: 'Mínimo 8 caracteres.' });
        if (password !== confirm) return setMsg({ error: true, text: 'Las contraseñas no coinciden.' });
        setBusy(true); setMsg(null);
        const { error } = await supabase.auth.updateUser({ password });
        setBusy(false);
        if (error) return setMsg({ error: true, text: 'No se pudo cambiar. Intenta de nuevo.' });
        setMsg({ text: 'Listo, tu contraseña cambió.' });
        setTimeout(onClose, 1400);
    };
    return (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-labelledby="pw-title">
            <form onSubmit={submit} className="relative w-full max-w-md rounded-3xl border border-white/10 bg-surface p-7 space-y-5">
                <button type="button" onClick={onClose} aria-label={t('Cerrar')} className="absolute top-4 right-4 p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5"><X size={18} /></button>
                <h3 id="pw-title" className="font-display text-2xl font-extrabold tracking-[-0.02em]">{t('Nueva contraseña')}</h3>
                <div>
                    <Label htmlFor="pw-new">Contraseña nueva</Label>
                    <input id="pw-new" name="password" type="password" required minLength={8} autoComplete="new-password" autoFocus className={input} />
                </div>
                <div>
                    <Label htmlFor="pw-confirm">Repítela</Label>
                    <input id="pw-confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className={input} />
                </div>
                <Note msg={msg} />
                <button type="submit" disabled={busy} className={`${btnPrimary} w-full`}>{busy && <Loader2 size={16} className="animate-spin" />} {t('Cambiar contraseña')}</button>
            </form>
        </div>
    );
};

const when = (d, locale) => d ? new Date(d).toLocaleString(locale, { dateStyle: 'long', timeStyle: 'short' }) : null;

export const Security = ({ user }) => {
    const navigate = useNavigate();
    const [pw, setPw] = useState(false);
    const [busy, setBusy] = useState(false);
    const { t, locale } = usePrefs();
    const google = (user?.app_metadata?.providers || [user?.app_metadata?.provider]).includes('google');

    const signOutEverywhere = async () => {
        if (!window.confirm(t('Se cerrará tu sesión en todos tus dispositivos, también en este. ¿Seguir?'))) return;
        setBusy(true);
        await supabase.auth.signOut({ scope: 'global' }).catch(() => {});
        navigate('/login', { replace: true });
    };

    return (
        <div>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <li className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p className="font-semibold text-white">{t('Contraseña')}</p>
                        <p className="text-sm text-text-muted">{t(google ? 'Entras con Google. También puedes crear una contraseña para entrar con tu correo.' : 'Usa una que no tengas en otras páginas.')}</p>
                    </div>
                    <button onClick={() => setPw(true)} className={`${btnGhost} shrink-0`}>{t(google ? 'Crear contraseña' : 'Cambiar contraseña')}</button>
                </li>
                <li className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p className="font-semibold text-white">{t('Sesiones abiertas')}</p>
                        <p className="text-sm text-text-muted">{t('Si usaste tu cuenta en un equipo ajeno, ciérrala en todos lados. Último ingreso: {d}', { d: when(user?.last_sign_in_at, locale) || t('sin registro') })}</p>
                    </div>
                    <button onClick={signOutEverywhere} disabled={busy} className={`${btnGhost} shrink-0 hover:border-danger/60 hover:text-danger`}>
                        {busy && <Loader2 size={16} className="animate-spin" />} {t('Cerrar en todos los dispositivos')}
                    </button>
                </li>
            </ul>
            {pw && <PasswordModal onClose={() => setPw(false)} />}
        </div>
    );
};

// ── Idioma y tema ── (se guardan en este navegador; no hace falta ir a la base de datos)
const THEMES = [
    ['dark', 'Oscuro', '#050C17'],
    ['light', 'Claro', '#F4F7FB'],
    ['auto', 'Automático', 'linear-gradient(135deg, #F4F7FB 50%, #050C17 50%)'],
];
const choice = (on) => `rounded-2xl border p-4 text-left transition-colors ${on ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/25'}`;

export const Appearance = () => {
    const { t, lang, setLang, theme, setTheme } = usePrefs();
    return (
        <div className="space-y-8">
            <div>
                <p className="text-sm font-medium text-white/70 mb-2">{t('Idioma')}</p>
                <div className="grid grid-cols-2 gap-3 max-w-sm" role="radiogroup" aria-label={t('Idioma')}>
                    {[['es', 'Español'], ['en', 'English']].map(([v, name]) => (
                        <button key={v} type="button" role="radio" aria-checked={lang === v} lang={v} onClick={() => setLang(v)} className={choice(lang === v)}>
                            <span className="font-semibold text-white">{name}</span>
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <p className="text-sm font-medium text-white/70 mb-2">{t('Tema')}</p>
                <div className="grid grid-cols-3 gap-3 max-w-lg" role="radiogroup" aria-label={t('Tema')}>
                    {THEMES.map(([v, name, swatch]) => (
                        <button key={v} type="button" role="radio" aria-checked={theme === v} onClick={() => setTheme(v)} className={choice(theme === v)}>
                            <span className="block h-14 rounded-xl ring-1 ring-inset ring-white/15" style={{ background: swatch }} aria-hidden="true" />
                            <span className="mt-3 block font-semibold text-white">{t(name)}</span>
                        </button>
                    ))}
                </div>
                <p className="mt-3 text-sm text-text-muted">{t('Automático sigue el modo de tu teléfono o computadora.')}</p>
            </div>
        </div>
    );
};
