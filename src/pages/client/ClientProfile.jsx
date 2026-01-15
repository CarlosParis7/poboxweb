import React, { useState } from 'react';
import { User, Mail, Smartphone, Bell, Lock, HelpCircle, MapPin, Copy, Check, Clipboard, Send, X, Loader2 } from 'lucide-react';
import { clientProfile } from '../../data/clientMockData';

// --- Subcomponents ---

const CopyButton = ({ text }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-text-muted hover:text-white transition-colors relative group"
            title="Copiar"
        >
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            {copied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs bg-green-500 text-white px-2 py-1 rounded shadow-lg animate-in fade-in zoom-in pointer-events-none">
                    Copiado
                </span>
            )}
        </button>
    );
};

const AddressField = ({ label, value }) => (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 group hover:border-primary/20 transition-colors">
        <div>
            <label className="text-xs text-text-muted uppercase tracking-wider block mb-1">{label}</label>
            <p className="text-white font-medium select-all">{value}</p>
        </div>
        <CopyButton text={value} />
    </div>
);

const EmailModal = ({ isOpen, onClose, defaultEmail, addressData }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [email, setEmail] = useState(defaultEmail);
    const [includeInstructions, setIncludeInstructions] = useState(true);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
            }, 2000);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-md glass-card rounded-2xl overflow-hidden animate-in zoom-in-95 border border-white/10">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white">Enviar dirección</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-text-muted hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    {success ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Check size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-2">¡Enviado!</h4>
                            <p className="text-text-muted">Revisa tu bandeja de entrada.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted">Enviar a email</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                                />
                            </div>

                            <label className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                                <input
                                    type="checkbox"
                                    checked={includeInstructions}
                                    onChange={(e) => setIncludeInstructions(e.target.checked)}
                                    className="rounded bg-white/10 border-white/20 text-primary focus:ring-0 w-5 h-5"
                                />
                                <span className="text-sm text-white">Incluir instrucciones de uso</span>
                            </label>

                            <div className="pt-2 flex gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-[2] py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                                    {isLoading ? 'Enviando...' : 'Enviar'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Main Component ---

const ClientProfile = () => {
    const [fullAddressCopied, setFullAddressCopied] = useState(false);
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

    // Safely access address to avoid crashes if mock data is incomplete during hot reload
    const address = clientProfile.address || {};

    const handleCopyFull = () => {
        const fullText = `
Name: ${clientProfile.name}
Address: ${address.street}
City/State/Zip: ${address.city}, ${address.state} ${address.zip}
Country: ${address.country}
Locker: ${clientProfile.lockerId}
        `.trim();

        navigator.clipboard.writeText(fullText);
        setFullAddressCopied(true);
        setTimeout(() => setFullAddressCopied(false), 2000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-white">Mi Perfil</h1>

            {/* Main Profile Card */}
            <div className="glass-card p-8 rounded-3xl text-center md:text-left flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-2xl ring-4 ring-white/10">
                    {clientProfile.avatar}
                </div>
                <div className="flex-1 space-y-2">
                    <h2 className="text-2xl font-bold text-white">{clientProfile.name}</h2>
                    <p className="text-primary font-mono bg-primary/10 inline-block px-3 py-1 rounded-lg border border-primary/20">
                        Casillero: {clientProfile.lockerId}
                    </p>
                    <p className="text-text-muted">{clientProfile.company}</p>
                </div>
            </div>

            {/* Address Section */}
            {address.street && (
                <div>
                    <div className="mb-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <MapPin size={24} className="text-primary" />
                            Dirección de Casillero
                        </h3>
                        <p className="text-text-muted text-sm ml-8">Usa esta dirección para tus compras internacionales.</p>
                    </div>

                    <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden">
                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

                        <div className="relative z-10 grid gap-4 mb-8">
                            <AddressField label="Nombre Completo" value={clientProfile.name} />
                            <AddressField label="Dirección (Address Line 1)" value={address.street} />
                            <div className="grid md:grid-cols-2 gap-4">
                                <AddressField label="Ciudad / Estado / ZIP" value={`${address.city}, ${address.state} ${address.zip}`} />
                                <AddressField label="País" value={address.country} />
                            </div>
                            <AddressField label="Tu Casillero (Obligatorio)" value={clientProfile.lockerId} />
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
                            <p className="text-sm text-text-muted flex items-center gap-2">
                                <HelpCircle size={16} />
                                Incluye siempre tu número de casillero para evitar retrasos.
                            </p>
                            <div className="flex gap-3 w-full md:w-auto">
                                <button
                                    onClick={() => setIsEmailModalOpen(true)}
                                    className="flex-1 md:flex-none px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2 border border-white/10"
                                >
                                    <Mail size={18} />
                                    Enviar por email
                                </button>
                                <button
                                    onClick={handleCopyFull}
                                    className="flex-[2] md:flex-none px-6 py-3 bg-primary hover:bg-primary-glow text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2"
                                >
                                    {fullAddressCopied ? <Check size={18} /> : <Clipboard size={18} />}
                                    {fullAddressCopied ? '¡Copiado!' : 'Copiar todo'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Contact Info */}
                <div className="glass-card p-6 rounded-2xl space-y-4">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <User size={20} className="text-primary" />
                        Datos de Contacto
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                            <Mail size={18} className="text-text-muted" />
                            <div>
                                <label className="text-xs text-text-muted block">Email</label>
                                <span className="text-white text-sm">{clientProfile.email}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                            <Smartphone size={18} className="text-text-muted" />
                            <div>
                                <label className="text-xs text-text-muted block">Teléfono</label>
                                <span className="text-white text-sm">{clientProfile.phone}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="glass-card p-6 rounded-2xl space-y-4">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <SettingsIcon size={20} className="text-primary" />
                        Preferencias
                    </h3>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                            <div className="flex items-center gap-3">
                                <Bell size={18} className="text-text-muted" />
                                <span className="text-white text-sm">Notificaciones Email</span>
                            </div>
                            <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                        <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors text-left">
                            <Lock size={18} className="text-text-muted" />
                            <span className="text-white text-sm">Cambiar Contraseña</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Support */}
            <div className="glass-card p-6 rounded-2xl flex items-center justify-between bg-gradient-to-r from-primary/20 to-transparent border-primary/20">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-full text-white">
                        <HelpCircle size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">¿Necesitas ayuda?</h3>
                        <p className="text-sm text-text-muted">Contacta con nuestro equipo de soporte.</p>
                    </div>
                </div>
                <button className="px-6 py-2 bg-primary text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                    Soporte WhatsApp
                </button>
            </div>

            <EmailModal
                isOpen={isEmailModalOpen}
                onClose={() => setIsEmailModalOpen(false)}
                defaultEmail={clientProfile.email}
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
