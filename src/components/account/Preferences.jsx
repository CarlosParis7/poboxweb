import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, X } from 'lucide-react';
import { supabase } from '../../config/supabase';
import { updateMyProfile } from '../../data/supabaseData';
import { input, btnPrimary, btnGhost, Label, Note, Switch } from './ui';
import useScrollLock from '../../hooks/useScrollLock';

// ── Avisos ──
export const Notifications = ({ profile, onSaved }) => {
    const [error, setError] = useState(null);
    const [busy, setBusy] = useState(null);
    const rows = [
        ['notify_email', 'Estado de mis paquetes por correo', 'Cuando llega a Miami, sale en vuelo, pasa aduana y está listo.'],
        ['notify_whatsapp', 'Estado de mis paquetes por WhatsApp', profile?.phone ? `Al ${profile.phone}.` : 'Agrega tu WhatsApp en Información personal.'],
        ['offers_email', 'Ofertas por correo', 'Promociones de envío, pocas veces al mes.'],
    ];
    const toggle = async (key, on) => {
        setBusy(key); setError(null);
        try { await updateMyProfile(profile.id, { [key]: on }); await onSaved(); } catch { setError('No se pudo guardar. Intenta de nuevo.'); } finally { setBusy(null); }
    };
    return (
        <div>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {rows.map(([key, title, text]) => (
                    <li key={key} className="py-4 flex items-center justify-between gap-6">
                        <div>
                            <p className="font-semibold text-white">{title}</p>
                            <p className="text-sm text-text-muted">{text}</p>
                        </div>
                        <Switch label={title} on={profile?.[key] !== false} onChange={(on) => toggle(key, on)}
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
            <form onSubmit={submit} className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#0E1828] p-7 space-y-5">
                <button type="button" onClick={onClose} aria-label="Cerrar" className="absolute top-4 right-4 p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5"><X size={18} /></button>
                <h3 id="pw-title" className="font-display text-2xl font-extrabold tracking-[-0.02em]">Nueva contraseña</h3>
                <div>
                    <Label htmlFor="pw-new">Contraseña nueva</Label>
                    <input id="pw-new" name="password" type="password" required minLength={8} autoComplete="new-password" autoFocus className={input} />
                </div>
                <div>
                    <Label htmlFor="pw-confirm">Repítela</Label>
                    <input id="pw-confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className={input} />
                </div>
                <Note msg={msg} />
                <button type="submit" disabled={busy} className={`${btnPrimary} w-full`}>{busy && <Loader2 size={16} className="animate-spin" />} Cambiar contraseña</button>
            </form>
        </div>
    );
};

const when = (d) => d ? new Date(d).toLocaleString('es-PA', { dateStyle: 'long', timeStyle: 'short' }) : 'sin registro';

export const Security = ({ user }) => {
    const navigate = useNavigate();
    const [pw, setPw] = useState(false);
    const [busy, setBusy] = useState(false);
    const google = (user?.app_metadata?.providers || [user?.app_metadata?.provider]).includes('google');

    const signOutEverywhere = async () => {
        if (!window.confirm('Se cerrará tu sesión en todos tus dispositivos, también en este. ¿Seguir?')) return;
        setBusy(true);
        await supabase.auth.signOut({ scope: 'global' }).catch(() => {});
        navigate('/login', { replace: true });
    };

    return (
        <div>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <li className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p className="font-semibold text-white">Contraseña</p>
                        <p className="text-sm text-text-muted">{google ? 'Entras con Google. También puedes crear una contraseña para entrar con tu correo.' : 'Usa una que no tengas en otras páginas.'}</p>
                    </div>
                    <button onClick={() => setPw(true)} className={`${btnGhost} shrink-0`}>{google ? 'Crear contraseña' : 'Cambiar contraseña'}</button>
                </li>
                <li className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p className="font-semibold text-white">Sesiones abiertas</p>
                        <p className="text-sm text-text-muted">Si usaste tu cuenta en un equipo ajeno, ciérrala en todos lados. Último ingreso: {when(user?.last_sign_in_at)}</p>
                    </div>
                    <button onClick={signOutEverywhere} disabled={busy} className={`${btnGhost} shrink-0 hover:border-danger/60 hover:text-danger`}>
                        {busy && <Loader2 size={16} className="animate-spin" />} Cerrar en todos los dispositivos
                    </button>
                </li>
            </ul>
            {pw && <PasswordModal onClose={() => setPw(false)} />}
        </div>
    );
};
