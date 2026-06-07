import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2, ShieldCheck, Package, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useScrollLock from '../hooks/useScrollLock';

const ease = [0.22, 1, 0.36, 1];

const GoogleIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
);

const FacebookIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

const AppleIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
);

// Floating-label input — label floats when filled or focused
const FloatingInput = ({ id, label, type = 'text', value, onChange, placeholder, required, autoComplete }) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
    const hasValue = value && value.length > 0;

    return (
        <div className="relative group/field">
            <input
                id={id}
                type={inputType}
                required={required}
                value={value}
                onChange={onChange}
                autoComplete={autoComplete}
                placeholder=" "
                className={[
                    'peer w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl px-4 pt-[1.35rem] pb-2 text-[14px] text-white',
                    'focus:outline-none focus:border-primary/50 focus:bg-white/[0.05]',
                    'focus:shadow-[0_0_0_3px_rgba(47,123,255,0.09),inset_0_1px_0_rgba(255,255,255,0.04)]',
                    'transition-all duration-200 placeholder-transparent',
                    isPassword ? 'pr-11' : '',
                ].join(' ')}
            />
            {/* Subtle top highlight on all inputs */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }} />
            <label
                htmlFor={id}
                className="absolute left-4 text-text-faint pointer-events-none origin-left transition-all duration-200
                    top-[1.05rem] text-[13px]
                    peer-focus:top-[0.45rem] peer-focus:text-[10px] peer-focus:text-primary/80 peer-focus:font-semibold peer-focus:tracking-wide
                    peer-[:not(:placeholder-shown)]:top-[0.45rem] peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-text-faint/60 peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-wide"
            >
                {label}
            </label>
            {isPassword && (
                <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-faint hover:text-white/60 transition-colors p-1 cursor-pointer"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
            )}
        </div>
    );
};

const SocialButton = ({ icon, label, onClick, className = '' }) => (
    <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.14 }}
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
        className={`w-full flex items-center justify-center gap-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] rounded-2xl px-4 py-2.5 text-[13px] text-text-muted hover:text-white/80 font-medium cursor-pointer transition-colors duration-150 ${className}`}
    >
        {icon}
        {label}
    </motion.button>
);

const Modal = ({ isOpen, onClose }) => {
    const [formState, setFormState] = useState('idle');
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const modalRef = useRef(null);

    useScrollLock(isOpen);

    useEffect(() => {
        if (!isOpen) {
            setFormState('idle');
            setFormData({ name: '', email: '', password: '' });
            return;
        }
        setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 220);
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e) => { if (e.key === 'Escape') onClose(); };
        if (isOpen) window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('loading');
        setTimeout(() => setFormState('success'), 900);
    };

    const field = (key) => ({
        value: formData[key],
        onChange: (e) => setFormData(prev => ({ ...prev, [key]: e.target.value })),
    });

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-title"
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="absolute inset-0 bg-background/75 backdrop-blur-md cursor-pointer"
                        onClick={onClose}
                        aria-hidden="true"
                    />

                    {/* Panel */}
                    <motion.div
                        ref={modalRef}
                        initial={{ opacity: 0, y: 24, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.97 }}
                        transition={{ duration: 0.3, ease }}
                        className="relative w-full max-w-[420px] bg-[#0d1117] border border-white/[0.08] rounded-2xl overflow-hidden"
                        style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(47,123,255,0.06)' }}
                    >
                        {/* Top ambient glow */}
                        <div
                            className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-24 pointer-events-none"
                            aria-hidden="true"
                            style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(47,123,255,0.18) 0%, transparent 70%)' }}
                        />

                        {/* Close */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-20 text-text-faint hover:text-white/80 transition-colors p-1.5 rounded-lg hover:bg-white/[0.06] cursor-pointer"
                            aria-label="Cerrar"
                        >
                            <X size={17} />
                        </button>

                        <div className="relative z-10 p-7">
                            <AnimatePresence mode="wait">
                                {/* ── Success state ── */}
                                {formState === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.94 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.35, ease }}
                                        className="flex flex-col items-center text-center py-10"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.1, duration: 0.4, ease }}
                                            className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center text-primary mb-5"
                                        >
                                            <CheckCircle size={28} strokeWidth={1.5} />
                                        </motion.div>
                                        <h3 className="font-display text-[1.4rem] font-bold text-white mb-2" style={{ letterSpacing: '-0.02em' }}>
                                            ¡Tu casillero está listo!
                                        </h3>
                                        <p className="text-text-muted text-sm max-w-[260px] leading-relaxed">
                                            Revisa tu correo para confirmar la cuenta y empezar a recibir paquetes.
                                        </p>
                                        <button
                                            onClick={onClose}
                                            className="mt-8 px-6 py-2.5 bg-primary/10 hover:bg-primary/20 border border-primary/20 rounded-xl text-primary text-sm font-medium transition-colors cursor-pointer"
                                        >
                                            Entendido
                                        </button>
                                    </motion.div>

                                ) : (
                                    /* ── Form state ── */
                                    <motion.div
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.18 }}
                                    >
                                        {/* Header */}
                                        <div className="flex items-center gap-3.5 mb-6">
                                            <div className="relative w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_16px_rgba(47,123,255,0.35)] shrink-0">
                                                <Package size={18} strokeWidth={1.75} className="text-white" />
                                                {/* Orange accent dot */}
                                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_6px_rgba(255,138,61,0.6)] border border-[#0d1117]" />
                                            </div>
                                            <div>
                                                <h2
                                                    id="modal-title"
                                                    className="font-display font-bold text-white leading-tight"
                                                    style={{ fontSize: '1.1rem', letterSpacing: '-0.02em' }}
                                                >
                                                    Abre tu casillero gratis
                                                </h2>
                                                <p className="text-text-faint text-[12px] mt-0.5">
                                                    Sin tarjeta de crédito ni contratos.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Social buttons */}
                                        <div className="space-y-2 mb-5">
                                            <SocialButton icon={<GoogleIcon />} label="Continuar con Google" />
                                            <div className="grid grid-cols-2 gap-2">
                                                <SocialButton icon={<FacebookIcon />} label="Facebook" />
                                                <SocialButton icon={<AppleIcon />} label="Apple" />
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="h-px bg-white/[0.07] flex-1" />
                                            <span className="text-[11px] text-text-faint uppercase tracking-[0.06em]">o con tu correo</span>
                                            <div className="h-px bg-white/[0.07] flex-1" />
                                        </div>

                                        {/* Form */}
                                        <form onSubmit={handleSubmit} className="space-y-3">
                                            <FloatingInput
                                                id="reg-name"
                                                label="Nombre completo"
                                                required
                                                autoComplete="name"
                                                {...field('name')}
                                            />
                                            <FloatingInput
                                                id="reg-email"
                                                label="Correo electrónico"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                {...field('email')}
                                            />
                                            <FloatingInput
                                                id="reg-password"
                                                label="Contraseña — mínimo 8 caracteres"
                                                type="password"
                                                required
                                                autoComplete="new-password"
                                                {...field('password')}
                                            />

                                            <div className="pt-2 space-y-3">
                                                <motion.button
                                                    type="submit"
                                                    disabled={formState === 'loading'}
                                                    whileHover={formState !== 'loading' ? { y: -2, boxShadow: '0 14px 36px rgba(47,123,255,0.38)' } : {}}
                                                    whileTap={{ scale: 0.98 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(47,123,255,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                                >
                                                    {formState === 'loading'
                                                        ? <Loader2 className="animate-spin" size={18} />
                                                        : 'Crear cuenta gratis'
                                                    }
                                                </motion.button>

                                                <p className="text-center text-[13px] text-text-faint">
                                                    ¿Ya tienes cuenta?{' '}
                                                    <button
                                                        type="button"
                                                        onClick={onClose}
                                                        className="text-accent hover:text-accent-soft font-semibold transition-colors cursor-pointer"
                                                    >
                                                        Iniciar sesión
                                                    </button>
                                                </p>

                                                <p className="text-center text-[11px] text-text-faint/50 flex items-center justify-center gap-1.5">
                                                    <ShieldCheck size={11} />
                                                    Datos cifrados. No compartimos tu información.
                                                </p>
                                            </div>
                                        </form>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default Modal;
