import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';

const DemoModal = ({ isOpen, onClose }) => {
    const [formState, setFormState] = useState('idle'); // idle, loading, success
    const [formData, setFormData] = useState({ company: '', name: '', email: '', whatsapp: '' });
    const modalRef = useRef(null);

    // Custom hook to lock body scroll
    useScrollLock(isOpen);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 100);
        } else {
            setFormState('idle');
            setFormData({ company: '', name: '', email: '', whatsapp: '' });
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
            role="dialog"
            aria-modal="true"
        >
            {/* Blocking Overlay */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                ref={modalRef}
                className="relative z-[1001] w-full max-w-md glass-card rounded-3xl p-8 overflow-hidden animate-in zoom-in-95 duration-200 shadow-2xl ring-1 ring-white/10"
                role="document"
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
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 animate-in zoom-in">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">¡Solicitud enviada!</h3>
                        <p className="text-text-muted">
                            Gracias. Nuestro equipo se pondrá en contacto para mostrarte la plataforma.
                        </p>
                        <button
                            onClick={onClose}
                            className="mt-8 px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-white font-medium transition-colors"
                        >
                            Cerrar
                        </button>
                    </div>
                ) : (
                    <div className="relative z-10">
                        <h2 id="demo-modal-title" className="text-2xl font-bold text-white mb-2 relative">
                            Solicitar Demo
                        </h2>
                        <p className="text-text-muted mb-6">
                            Déjanos tus datos y te contactaremos para agendar una demostración personalizada.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1">
                                <label htmlFor="company" className="text-sm font-medium text-text-muted ml-1">
                                    Empresa
                                </label>
                                <input
                                    id="company"
                                    type="text"
                                    required
                                    value={formData.company}
                                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                    placeholder="Nombre de tu empresa"
                                />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="name" className="text-sm font-medium text-text-muted ml-1">
                                    Nombre
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                    placeholder="Tu nombre completo"
                                />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="email" className="text-sm font-medium text-text-muted ml-1">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                    placeholder="tu@email.com"
                                />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="whatsapp" className="text-sm font-medium text-text-muted ml-1">
                                    WhatsApp
                                </label>
                                <input
                                    id="whatsapp"
                                    type="tel"
                                    required
                                    value={formData.whatsapp}
                                    onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                    placeholder="+507 6123 4567"
                                />
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={formState === 'loading'}
                                    className="w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all flex items-center justify-center gap-2 overflow-hidden"
                                >
                                    {formState === 'loading' ? (
                                        <Loader2 className="animate-spin w-5 h-5" />
                                    ) : (
                                        'Enviar Solicitud'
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

export default DemoModal;
