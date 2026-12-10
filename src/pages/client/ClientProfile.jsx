import React, { useState } from 'react';
import { Mail, Smartphone, Lock, MapPin, Copy, Check, Clipboard, X, Loader2, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { WAREHOUSE } from '../../config/business';
import { supabase } from '../../config/supabase';
import { showLocker } from '../../utils/scan';
import { toWhatsApp } from '../../utils/phone';
import { saveWhatsApp, setOffersEmail } from '../../data/supabaseData';

// --- Subcomponents ---

const CopyButton = ({ text, label }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleCopy}
            className="group relative p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            title={label || "Copiar"}
        >
            {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
        </button>
    );
};

const AddressGroup = ({ title, children }) => (
    <div className="space-y-3">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{title}</h4>
        <div className="space-y-2">
            {children}
        </div>
    </div>
);

const AddressField = ({ value, isTarget }) => (
    <div className={`flex items-center justify-between p-3 rounded-lg border transition-all ${isTarget ? 'bg-primary/10 border-primary/30' : 'bg-[#0f1623]/50 border-white/5 hover:border-white/10'}`}>
        <span className={`font-medium ${isTarget ? 'text-white' : 'text-gray-300'}`}>{value}</span>
        <CopyButton text={value} />
    </div>
);

const ChangePasswordModal = ({ isOpen, onClose }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { password, confirm } = Object.fromEntries(new FormData(e.currentTarget));
        if (password.length < 8) return setError('Mínimo 8 caracteres.');
        if (password !== confirm) return setError('Las contraseñas no coinciden.');
        setError(null);
        setIsLoading(true);
        const { error: updateError } = await supabase.auth.updateUser({ password });
        setIsLoading(false);
        if (updateError) return setError('No se pudo actualizar. Intenta de nuevo.');
        setSuccess(true);
        setTimeout(() => { setSuccess(false); onClose(); }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-md glass-card rounded-2xl overflow-hidden animate-in zoom-in-95 border border-white/10 shadow-2xl">
                <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                    <h3 className="text-xl font-bold text-white">Cambiar Contraseña</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6">
                    {success ? (
                        <div className="text-center py-6">
                            <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-500/20">
                                <Check size={28} />
                            </div>
                            <h4 className="text-lg font-bold text-white">¡Contraseña Actualizada!</h4>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && <p role="alert" className="text-sm text-danger">{error}</p>}
                            <div className="space-y-1.5">
                                <label htmlFor="new-password" className="text-sm font-medium text-gray-400">Nueva contraseña</label>
                                <input id="new-password" name="password" type="password" required minLength={8} autoComplete="new-password" className="w-full bg-[#0f1623] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50" />
                            </div>
                            <div className="space-y-1.5">
                                <label htmlFor="confirm-password" className="text-sm font-medium text-gray-400">Repite la contraseña</label>
                                <input id="confirm-password" name="confirm" type="password" required minLength={8} autoComplete="new-password" className="w-full bg-[#0f1623] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50" />
                            </div>
                            <div className="pt-2 flex gap-3">
                                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium">Cancelar</button>
                                <button type="submit" disabled={isLoading} className="flex-[2] py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-lg flex items-center justify-center gap-2">
                                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
                                    {isLoading ? 'Guardando...' : 'Actualizar'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

// WhatsApp del cliente: se ve, se agrega o se cambia aquí mismo.
const WhatsAppField = ({ phone, onSaved }) => {
    const [editing, setEditing] = useState(false);
    const [value, setValue] = useState('');
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState(null);

    const start = () => { setValue(phone || ''); setMsg(null); setEditing(true); };
    const submit = async (e) => {
        e.preventDefault();
        const digits = toWhatsApp(value);
        if (!digits) return setMsg({ error: true, text: 'Escribe el número completo, por ejemplo 6123-4567.' });
        setSaving(true);
        try {
            const data = await saveWhatsApp(digits);
            await onSaved();
            setEditing(false);
            setMsg({ text: data.sent ? 'Guardado. Te enviamos tu dirección por WhatsApp.' : 'Número guardado.' });
        } catch (err) {
            setMsg({ error: true, text: err.message === 'session' ? 'Tu sesión expiró. Cierra sesión y vuelve a entrar.' : 'No pudimos guardarlo. Intenta de nuevo.' });
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="flex items-start gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-white/5 text-gray-400">
                <Smartphone size={16} />
            </div>
            <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold block">WhatsApp</span>
                {editing ? (
                    <form onSubmit={submit} className="mt-1 flex gap-2">
                        <input type="tel" inputMode="tel" autoComplete="tel" autoFocus required aria-label="Número de WhatsApp"
                            value={value} onChange={(e) => setValue(e.target.value)} placeholder="6123-4567"
                            className="flex-1 min-w-0 bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-primary" />
                        <button type="submit" disabled={saving} className="px-3 rounded-lg bg-primary hover:bg-primary-glow text-white text-sm font-semibold disabled:opacity-60">
                            {saving ? <Loader2 size={14} className="animate-spin" /> : 'Guardar'}
                        </button>
                        <button type="button" onClick={() => setEditing(false)} aria-label="Cancelar" className="px-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5">
                            <X size={14} />
                        </button>
                    </form>
                ) : (
                    <span className="flex items-center gap-2 text-sm">
                        <span className="text-gray-300 font-medium">{phone || 'Sin número'}</span>
                        <button onClick={start} className="text-primary hover:underline font-semibold">{phone ? 'Cambiar' : 'Agregar'}</button>
                    </span>
                )}
                {msg && <p role={msg.error ? 'alert' : 'status'} className={`mt-1 text-xs ${msg.error ? 'text-danger' : 'text-success'}`}>{msg.text}</p>}
            </div>
        </div>
    );
};

// Interruptor de ofertas por correo (los avisos de paquetes llegan siempre).
const OffersToggle = ({ profile, onSaved }) => {
    const on = profile?.offers_email !== false;
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(false);
    const toggle = async () => {
        setSaving(true); setError(false);
        try { await setOffersEmail(profile.id, !on); await onSaved(); } catch { setError(true); } finally { setSaving(false); }
    };
    return (
        <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0f1623] border border-white/5">
            <div>
                <span className="text-gray-200 font-medium text-sm block">Ofertas por correo</span>
                <span className="text-xs text-gray-500">{error ? 'No se pudo guardar. Intenta de nuevo.' : 'Promociones de envío. Los avisos de tus paquetes llegan siempre.'}</span>
            </div>
            <button role="switch" aria-checked={on} aria-label="Ofertas por correo" disabled={saving || !profile?.id} onClick={toggle}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60 ${on ? 'bg-primary' : 'bg-white/15'}`}>
                <span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white transition-transform ${on ? 'translate-x-5' : ''}`} />
            </button>
        </div>
    );
};

// --- Main Component ---

const ClientProfile = () => {
    const { profile, user, reloadProfile } = useAuth();

    // Build a clientProfile object from Auth data
    const clientProfile = {
        name: profile?.name || user?.email || 'Cliente',
        email: user?.email || '',
        lockerId: showLocker(profile?.locker_id) || 'Asignando…',
        company: profile?.name || '',
        avatar: (profile?.name || 'CL').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
        address: {
            ...WAREHOUSE,
            fullAddress: `${WAREHOUSE.street}, ${WAREHOUSE.city}, ${WAREHOUSE.state} ${WAREHOUSE.zip}, ${WAREHOUSE.country}`
        }
    };

    const [fullAddressCopied, setFullAddressCopied] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    const address = clientProfile.address || {};

    const fullAddressText = `
Name: ${clientProfile.name} ${clientProfile.lockerId}
Address: ${address.street}
City: ${address.city}
State: ${address.state}
Zip: ${address.zip}
Phone: ${address.phone}
Country: ${address.country}
    `.trim();

    const handleCopyFull = () => {
        navigator.clipboard?.writeText(fullAddressText);
        setFullAddressCopied(true);
        setTimeout(() => setFullAddressCopied(false), 2000);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Mi Perfil</h1>
                    <p className="text-gray-400 text-sm mt-1">Administra tu cuenta y preferencias.</p>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Cuenta Operativa
                </div>
            </div>

            {/* Header & Locker Card Container */}
            <div className="grid md:grid-cols-[300px_1fr] gap-6 items-start">

                {/* Visual Identity Column */}
                <div className="space-y-6">
                    <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center space-y-4 border-white/5 bg-[#0f1623]/50">
                        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#1a2333] to-[#0f1623] flex items-center justify-center text-3xl font-bold text-gray-300 shadow-2xl border-4 border-[#0f1623] ring-1 ring-white/10">
                            {clientProfile.avatar}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white mb-1">{clientProfile.name}</h2>
                            <p className="text-gray-500 text-sm">{clientProfile.company}</p>
                        </div>
                        <div className="w-full pt-4 border-t border-white/5">
                            <div className="inline-flex flex-col items-center">
                                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Tu Casillero</span>
                                <span className="text-2xl font-mono font-bold text-white tracking-wider px-4 py-1.5 bg-white/5 rounded-lg border border-white/10">
                                    {clientProfile.lockerId}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Compact Contact Info - REMOVED */}

                </div>

                {/* Main Locker Address - Focal Point */}
                <div className="space-y-6">
                    <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden border border-white/10 bg-[#151e2d] shadow-2xl">
                        {/* Subtle Header */}
                        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                            <div>
                                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                    <MapPin size={20} className="text-primary" />
                                    Dirección de Casillero
                                </h3>
                                <p className="text-gray-500 text-xs mt-1">Usa estos datos exactos para tus compras.</p>
                            </div>
                            <div className="hidden sm:block">
                                <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded border border-emerald-400/20">
                                    Dirección Verificada
                                </span>
                            </div>
                        </div>

                        {/* Grouped Fields */}
                        <div className="grid gap-6">
                            <AddressGroup title="1. Nombre + casillero (no olvides el BOXU)">
                                <AddressField value={`${clientProfile.name} ${clientProfile.lockerId}`} isTarget={true} />
                            </AddressGroup>

                            <AddressGroup title="2. Dirección Física">
                                <AddressField value={address.street} />
                                <div className="grid grid-cols-2 gap-3">
                                    <AddressField value={`${address.city}, ${address.state} ${address.zip}`} />
                                    <AddressField value={address.country} />
                                </div>
                                <AddressField value={address.phone} />
                            </AddressGroup>
                        </div>

                        {/* Action Bar */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 mt-4">
                            <div className="flex gap-3 w-full">
                                <button
                                    onClick={handleCopyFull}
                                    className="flex-1 px-6 py-3.5 bg-primary hover:bg-primary-glow text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                >
                                    {fullAddressCopied ? <Check size={18} /> : <Clipboard size={18} />}
                                    {fullAddressCopied ? '¡Datos Copiados!' : 'Copiar Dirección Completa'}
                                </button>
                                <a
                                    href={`mailto:${clientProfile.email}?subject=${encodeURIComponent('Mi dirección en Miami')}&body=${encodeURIComponent(fullAddressText)}`}
                                    className="px-4 py-3.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium border border-white/10 transition-colors flex items-center justify-center gap-2"
                                    aria-label="Enviarme la dirección por email"
                                >
                                    <Mail size={18} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Functional Preferences */}
                    <div className="glass-card p-6 rounded-2xl border-white/5 bg-[#0f1623]/30">
                        <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
                            <SettingsIcon size={16} className="text-primary" />
                            Preferencias
                        </h3>

                        <div className="space-y-3">
                            {/* Contact Info Reference */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 p-4 rounded-xl bg-[#0f1623] border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-white/5 text-gray-400">
                                        <Mail size={16} />
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold block">Email</span>
                                        <span className="text-gray-300 text-sm font-medium">{clientProfile.email}</span>
                                    </div>
                                </div>
                                <WhatsAppField phone={profile?.phone} onSaved={reloadProfile} />
                            </div>

                            <OffersToggle profile={profile} onSaved={reloadProfile} />

                            <button
                                onClick={() => setIsPasswordModalOpen(true)}
                                className="w-full flex items-center justify-between p-4 rounded-xl bg-[#0f1623] border border-white/5 hover:bg-white/5 hover:border-white/10 transition-all text-left group"
                            >
                                <div className="flex items-center gap-3">
                                    <Lock size={18} className="text-gray-400 group-hover:text-white transition-colors" />
                                    <span className="text-gray-200 group-hover:text-white font-medium text-sm transition-colors">Cambiar Contraseña</span>
                                </div>
                                <ChevronRight size={16} className="text-gray-600 group-hover:text-gray-400" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <ChangePasswordModal
                isOpen={isPasswordModalOpen}
                onClose={() => setIsPasswordModalOpen(false)}
            />
        </div>
    );
};

// Helper Icon
const SettingsIcon = ({ size, className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

export default ClientProfile;
