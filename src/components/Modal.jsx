import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2, ShieldCheck } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';

const Modal = ({ isOpen, onClose }) => {
    const [formState, setFormState] = useState('idle'); // idle, loading, success
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const modalRef = useRef(null);

    // Custom hook to lock body scroll
    useScrollLock(isOpen);

    useEffect(() => {
        if (!isOpen) {
            setFormState('idle');
            setFormData({ name: '', email: '', password: '' });
            return;
        }

        // Focus management
        setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 100);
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
        }, 800);
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[1000] overflow-y-auto"
            role="dialog"
            aria-modal="true"
        >
            <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
                {/* Blocking Overlay */}
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
                    onClick={onClose}
                    aria-hidden="true"
                />

                <div
                    ref={modalRef}
                    className="relative transform overflow-hidden rounded-3xl glass-card text-left transition-all w-full max-w-md p-6 md:p-8 shadow-2xl ring-1 ring-white/10 animate-in zoom-in-95 duration-200"
                    role="document"
                >
                    {/* Glow Effects */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 z-10"
                        aria-label="Cerrar modal"
                    >
                        <X size={20} />
                    </button>

                    {/* Content */}
                    {formState === 'success' ? (
                        <div className="flex flex-col items-center text-center py-8 relative z-10">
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
                        <div className="relative z-10">
                            <h2 id="modal-title" className="text-3xl font-bold text-white mb-2 tracking-tight">
                                Bienvenido a BoxExpress
                            </h2>
                            <p className="text-white/40 mb-6 text-sm leading-relaxed">
                                Empieza gratis en minutos. Sin tarjeta de crédito.
                            </p>

                            {/* Social Login Buttons */}
                            <div className="flex flex-col gap-3 mb-6">
                                <button
                                    type="button"
                                    className="w-full relative flex items-center justify-center gap-3 bg-white text-gray-700 px-4 py-2.5 rounded-xl font-medium transition-all hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#18181b] focus:ring-white/20"
                                >
                                    <svg className="w-5 h-5 absolute left-4" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                    <span>Continuar con Google</span>
                                </button>

                                <button
                                    type="button"
                                    className="w-full relative flex items-center justify-center gap-3 bg-[#1877F2] text-white px-4 py-2.5 rounded-xl font-medium transition-all hover:bg-[#1864D9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#18181b] focus:ring-[#1877F2]/50"
                                >
                                    <svg className="w-5 h-5 absolute left-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                    <span>Continuar con Facebook</span>
                                </button>

                                <button
                                    type="button"
                                    className="w-full relative flex items-center justify-center gap-3 bg-white text-black px-4 py-2.5 rounded-xl font-medium transition-all hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#18181b] focus:ring-white/20"
                                >
                                    <svg className="w-5 h-5 absolute left-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M17.05 20.28c-.98.95-2.05.88-3.08.38-1.09-.53-2.09-.56-3.23 0-1.4.69-2.25.66-3.32-.47-2.58-2.71-3.66-6.66-1.52-9.75 1.15-1.63 2.92-2.34 4.55-2.19 1.25.13 2.25.75 3 1.22.75.44 1.75.41 2.59-.03 1.25-.66 2.75-.81 3.94-.31 1.13.47 2.06 1.41 2.59 2.19-2.37 1.28-2.06 4.47-.03 6.09-.66 1.56-1.56 3.19-2.78 4.69-.66.81-1.34 1.31-2.03 1.09-1.25-2.09 1.32-3.6 2.86-3.87 1.48-.28 2.66.72 2.66.75z" />
                                    </svg>
                                    <span>Continuar con Apple</span>
                                </button>
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-px bg-white/10 flex-1"></div>
                                <span className="text-[10px] uppercase text-white/40 font-bold tracking-widest">o regístrate con tu correo</span>
                                <div className="h-px bg-white/10 flex-1"></div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-1">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">
                                        Nombre completo
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-secondary/50 focus:border-secondary focus:bg-white/10 transition-all duration-300"
                                        placeholder="Ej. Juan Pérez"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-1">
                                        Correo electrónico
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-secondary/50 focus:border-secondary focus:bg-white/10 transition-all duration-300"
                                        placeholder="juan@ejemplo.com"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="password" className="text-sm font-medium text-gray-400 ml-1">
                                        Contraseña
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        required
                                        value={formData.password}
                                        onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-secondary/50 focus:border-secondary focus:bg-white/10 transition-all duration-300"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <div className="pt-2 flex flex-col gap-4">
                                    <button
                                        type="submit"
                                        disabled={formState === 'loading'}
                                        className="w-full px-4 py-3.5 rounded-xl bg-primary hover:bg-secondary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-[0_0_20px_rgba(45,212,191,0.3)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden text-lg"
                                    >
                                        {formState === 'loading' ? (
                                            <Loader2 className="animate-spin w-5 h-5" />
                                        ) : (
                                            'Crear cuenta gratis'
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="w-full py-2 text-sm text-gray-400 hover:text-white transition-colors"
                                    >
                                        ¿Ya tienes cuenta? <span className="text-secondary font-medium">Iniciar sesión</span>
                                    </button>

                                    <p className="text-center text-[10px] text-white/30 flex items-center justify-center gap-1.5 mt-2">
                                        <ShieldCheck size={12} />
                                        Protegemos tu información con encriptación de nivel bancario. Nunca compartimos tus datos.
                                    </p>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Modal;
