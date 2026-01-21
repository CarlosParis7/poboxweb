import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';

const Modal = ({ isOpen, onClose }) => {
    const [formState, setFormState] = useState('idle'); // idle, loading, success
    const [formData, setFormData] = useState({ name: '', email: '' });
    const modalRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Simple focus trap or just focus first input
            setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 100);
        } else {
            document.body.style.overflow = 'unset';
            setFormState('idle');
            setFormData({ name: '', email: '' });
        }

        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('loading');

        // Simulate API call
        setTimeout(() => {
            setFormState('success');
        }, 800);
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                className="relative w-full max-w-md glass-card rounded-3xl p-8 overflow-hidden animate-in zoom-in-95 duration-200"
            >
                {/* Glow Effects */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px]" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
                >
                    <X size={20} />
                </button>

                {/* Content */}
                {formState === 'success' ? (
                    <div className="flex flex-col items-center text-center py-8">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 animate-in zoom-in">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">¡Listo!</h3>
                        <p className="text-text-muted">
                            Revisa tu correo para confirmar tu casillero y comenzar a usarlo.
                        </p>
                        <button
                            onClick={onClose}
                            className="mt-8 px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-white font-medium transition-colors"
                        >
                            Cerrar
                        </button>
                    </div>
                ) : (
                    <>
                        <h2 id="modal-title" className="text-2xl font-bold text-white mb-2 relative">
                            Crear casillero
                        </h2>
                        <p className="text-text-muted mb-6">
                            Empieza gratis en minutos. Sin tarjeta de crédito.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1">
                                <label htmlFor="name" className="text-sm font-medium text-text-muted ml-1">
                                    Nombre completo
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                    placeholder="Ej. Juan Pérez"
                                />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="email" className="text-sm font-medium text-text-muted ml-1">
                                    Correo electrónico
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                    placeholder="juan@ejemplo.com"
                                />
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-text-muted font-semibold hover:bg-white/5 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={formState === 'loading'}
                                    className="flex-1 px-4 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-semibold shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all flex items-center justify-center gap-2 overflow-hidden"
                                >
                                    {formState === 'loading' ? (
                                        <Loader2 className="animate-spin w-5 h-5" />
                                    ) : (
                                        'Crear casillero'
                                    )}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default Modal;
