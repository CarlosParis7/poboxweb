import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2, User, Mail, Phone, MapPin, Briefcase } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';

const ClientModal = ({ isOpen, onClose }) => {
    const [formState, setFormState] = useState('idle'); // idle, loading, success
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        plan: 'Estándar'
    });
    const modalRef = useRef(null);

    // Custom hook to lock body scroll
    useScrollLock(isOpen);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 100);
        } else {
            setFormState('idle');
            setFormData({
                name: '',
                email: '',
                phone: '',
                address: '',
                plan: 'Estándar'
            });
        }
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEscape);
        }
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('loading');

        // Simulate API call
        setTimeout(() => {
            setFormState('success');
        }, 1000);
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
        >
            {/* Blocking Overlay */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                ref={modalRef}
                className="relative z-[1001] w-full max-w-lg glass-card rounded-3xl p-8 overflow-hidden animate-in zoom-in-95 duration-200 shadow-xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="client-modal-title"
            >
                {/* Glow Effects */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 z-10"
                >
                    <X size={20} />
                </button>

                {/* Content */}
                {formState === 'success' ? (
                    <div className="flex flex-col items-center text-center py-8 relative z-10">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-4 animate-in zoom-in">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">¡Cliente Registrado!</h3>
                        <p className="text-text-muted">
                            El nuevo cliente ha sido añadido al sistema exitosamente.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => { setFormState('idle'); setFormData({ name: '', email: '', phone: '', address: '', plan: 'Estándar' }); }}
                                className="px-6 py-2 bg-primary hover:bg-primary-glow rounded-full text-white font-medium transition-colors"
                            >
                                Registrar Otro
                            </button>
                            <button
                                onClick={onClose}
                                className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-white font-medium transition-colors"
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="relative z-10">
                        <h2 id="client-modal-title" className="text-2xl font-bold text-white mb-2 relative flex items-center gap-2">
                            <User className="text-primary" /> Nuevo Cliente
                        </h2>
                        <p className="text-text-muted mb-6">
                            Ingresa los datos personales del nuevo cliente.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted ml-1">Nombre Completo</label>
                                <div className="relative">
                                    <User size={16} className="absolute left-3 top-3.5 text-white/30" />
                                    <input
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="Juan Pérez"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Email</label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="juan@email.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Teléfono</label>
                                    <div className="relative">
                                        <Phone size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="+507 6000-0000"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted ml-1">Dirección (Opcional)</label>
                                <div className="relative">
                                    <MapPin size={16} className="absolute left-3 top-3.5 text-white/30" />
                                    <input
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="Ciudad, Calle, Edificio..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted ml-1">Plan</label>
                                <div className="relative">
                                    <Briefcase size={16} className="absolute left-3 top-3.5 text-white/30" />
                                    <select
                                        value={formData.plan}
                                        onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer appearance-none"
                                    >
                                        <option value="Estándar">Plan Estándar (Personal)</option>
                                        <option value="Premium">Plan Premium (Empresa Pequeña)</option>
                                        <option value="Corporate">Plan Corporate (Gran Empresa)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={formState === 'loading'}
                                    className="w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all flex items-center justify-center gap-2"
                                >
                                    {formState === 'loading' ? (
                                        <Loader2 className="animate-spin w-5 h-5" />
                                    ) : (
                                        'Crear Cliente'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientModal;
