import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2, ShieldCheck, Package, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useScrollLock from '../hooks/useScrollLock';
import { supabase } from '../config/supabase';

const ease = [0.22, 1, 0.36, 1];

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
                    'focus:shadow-[0_0_0_3px_rgba(23,126,249,0.09),inset_0_1px_0_rgba(255,255,255,0.04)]',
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

const Modal = ({ isOpen, onClose }) => {
    const [formState, setFormState] = useState('idle');
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState(null);
    const modalRef = useRef(null);
    const navigate = useNavigate();

    useScrollLock(isOpen);

    useEffect(() => {
        if (!isOpen) {
            setFormState('idle');
            setError(null);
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

    // Al confirmar el correo, la base de datos le crea su ficha y su casillero MIA-XXXX.
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if (formData.password.length < 8) {
            setError('La contraseña debe tener al menos 8 caracteres.');
            return;
        }
        setFormState('loading');
        const { data, error: signUpError } = await supabase.auth.signUp({
            email: formData.email.trim(),
            password: formData.password,
            options: {
                data: { name: formData.name.trim() },
                emailRedirectTo: `${window.location.origin}/login`,
            },
        });
        if (signUpError) {
            setError(signUpError.message?.includes('already registered')
                ? 'Ese correo ya tiene cuenta. Inicia sesión.'
                : 'No pudimos crear tu cuenta. Intenta de nuevo.');
            setFormState('idle');
            return;
        }
        // Correo ya registrado: Supabase responde "éxito" sin enviar nada (identities vacío).
        if (data?.user && data.user.identities?.length === 0) {
            setError('Ese correo ya tiene cuenta. Inicia sesión o usa "¿Olvidaste tu contraseña?".');
            setFormState('idle');
            return;
        }
        setFormState('success');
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
                        className="relative w-full max-w-[420px] bg-[#0A1424] border border-white/[0.08] rounded-2xl overflow-hidden"
                        style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(23,126,249,0.06)' }}
                    >
                        {/* Top ambient glow */}
                        <div
                            className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-24 pointer-events-none"
                            aria-hidden="true"
                            style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(23,126,249,0.18) 0%, transparent 70%)' }}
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
                                            ¡Casi listo!
                                        </h3>
                                        <p className="text-text-muted text-sm max-w-[260px] leading-relaxed">
                                            Te enviamos un correo. Confírmalo y tu casillero en Miami se activa al instante.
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
                                            <div className="relative w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_16px_rgba(23,126,249,0.35)] shrink-0">
                                                <Package size={18} strokeWidth={1.75} className="text-white" />
                                                {/* Orange accent dot */}
                                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_6px_rgba(255,138,61,0.6)] border border-[#0A1424]" />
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

                                        {/* Form */}
                                        <form onSubmit={handleSubmit} className="space-y-3">
                                            {error && (
                                                <p role="alert" className="text-[13px] text-danger bg-danger/10 border border-danger/20 rounded-xl px-3.5 py-2.5">
                                                    {error}
                                                </p>
                                            )}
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
                                                    whileHover={formState !== 'loading' ? { y: -2, boxShadow: '0 14px 36px rgba(23,126,249,0.38)' } : {}}
                                                    whileTap={{ scale: 0.98 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(23,126,249,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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
                                                        onClick={() => { onClose(); navigate('/login'); }}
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
