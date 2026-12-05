import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Loader2, AlertTriangle, CheckCircle, Eye, EyeOff, LayoutDashboard, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase, isRecoveryLink } from '../../config/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { BeamsBackground } from '../../components/BeamsBackground';

const ease = [0.22, 1, 0.36, 1];

const inputClass =
    'w-full bg-white/[0.04] border border-white/[0.09] rounded-xl pl-11 pr-4 py-3 text-white text-sm ' +
    'focus:border-primary/60 focus:bg-white/[0.06] focus:outline-none focus:shadow-[0_0_0_3px_rgba(47,123,255,0.10)] ' +
    'transition-all duration-200 placeholder:text-white/20 autofill:bg-transparent';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { signIn, signInDemo, user, role } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [resetSent, setResetSent] = useState(false);
    const [resetLoading, setResetLoading] = useState(false);
    // Llegó desde el enlace de "¿Olvidaste tu contraseña?": pedir la nueva.
    const [recovering, setRecovering] = useState(isRecoveryLink);

    if (user && role && !recovering) {
        const dest = role === 'admin' ? '/app/dashboard' : '/client/dashboard';
        navigate(dest, { replace: true });
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        if (recovering && password.length < 8) {
            setError('La contraseña debe tener al menos 8 caracteres.');
            return;
        }
        setIsLoading(true);
        try {
            if (recovering) {
                const { error: updateError } = await supabase.auth.updateUser({ password });
                if (updateError) throw updateError;
                setRecovering(false);
                return;
            }
            await signIn(email, password);
            const from = location.state?.from?.pathname;
            if (from) navigate(from, { replace: true });
        } catch (err) {
            setError(getErrorMessage(err.message));
        } finally {
            setIsLoading(false);
        }
    };

    const getErrorMessage = (msg) => {
        if (msg?.includes('Invalid login credentials')) return 'Correo o contraseña incorrectos.';
        if (msg?.includes('Email not confirmed')) return 'Tu correo no ha sido confirmado. Revisa tu bandeja.';
        if (msg?.includes('Too many requests')) return 'Demasiados intentos. Espera un momento.';
        return 'Ocurrió un error. Intenta de nuevo.';
    };

    const handleDemoLogin = (demoRole) => {
        signInDemo(demoRole);
        navigate(demoRole === 'admin' ? '/app/dashboard' : '/client/dashboard', { replace: true });
    };

    const handleResetPassword = async () => {
        if (!email) { setError('Ingresa tu correo primero.'); return; }
        setResetLoading(true);
        setError(null);
        setResetSent(false);
        try {
            const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/login`,
            });
            if (resetError) throw resetError;
            setResetSent(true);
        } catch {
            setError('No se pudo enviar el correo de recuperación.');
        } finally {
            setResetLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">

            {/* Beams background — login page only */}
            <BeamsBackground />

            <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease }}
                className="w-full max-w-[400px] relative z-10"
            >
                {/* Card */}
                <div className="bg-[#0d1117] border border-white/[0.08] rounded-2xl p-8 shadow-[0_32px_64px_rgba(0,0,0,0.4)]"
                    style={{ boxShadow: '0 32px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,138,61,0.06)' }}
                >

                    {/* Logo + header */}
                    <div className="text-center mb-8">
                        <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary mb-5 shadow-[0_0_20px_rgba(47,123,255,0.35)]">
                            <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                <rect x="1" y="5" width="14" height="9" rx="1.5" fill="white" fillOpacity="0.95" />
                                <path d="M4 5V4a4 4 0 018 0v1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                                <rect x="6" y="8" width="4" height="2.5" rx="0.75" fill="#2F7BFF" />
                            </svg>
                            {/* Accent dot — top-right */}
                            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent shadow-[0_0_8px_rgba(255,138,61,0.7)] border-2 border-[#0d1117]" />
                        </div>
                        <h1 className="font-display text-[1.4rem] font-bold text-white leading-tight mb-1.5" style={{ letterSpacing: '-0.02em' }}>
                            BoxExpress
                        </h1>
                        <p className="text-text-faint text-sm">
                            {recovering ? 'Elige tu nueva contraseña.' : 'Ingresa para gestionar tus envíos.'}
                        </p>
                    </div>

                    {/* Alerts */}
                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.22, ease }}
                                className="flex items-start gap-3 p-3.5 rounded-xl bg-danger/10 border border-danger/20 text-danger mb-5"
                            >
                                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                                <p className="text-[13px] leading-snug">{error}</p>
                            </motion.div>
                        )}
                        {resetSent && !error && (
                            <motion.div
                                key="reset"
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.22, ease }}
                                className="flex items-start gap-3 p-3.5 rounded-xl bg-success/10 border border-success/20 text-success mb-5"
                            >
                                <CheckCircle size={16} className="shrink-0 mt-0.5" />
                                <p className="text-[13px] leading-snug">Enlace de recuperación enviado a tu correo.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-4">
                        {/* Email */}
                        {!recovering && <div className="space-y-1.5">
                            <label htmlFor="login-email" className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                                Correo electrónico
                            </label>
                            <div className="relative">
                                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" />
                                <input
                                    id="login-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="tu@email.com"
                                    autoComplete="email"
                                    className={inputClass}
                                />
                            </div>
                        </div>}

                        {/* Password */}
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label htmlFor="login-password" className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                                    {recovering ? 'Nueva contraseña' : 'Contraseña'}
                                </label>
                                {!recovering && <button
                                    type="button"
                                    onClick={handleResetPassword}
                                    disabled={resetLoading}
                                    className="text-[12px] text-white/30 hover:text-accent transition-colors duration-200 cursor-pointer"
                                >
                                    {resetLoading ? 'Enviando...' : '¿Olvidaste tu contraseña?'}
                                </button>}
                            </div>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" />
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    autoComplete={recovering ? 'new-password' : 'current-password'}
                                    className={`${inputClass} pr-11`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(v => !v)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors duration-150 cursor-pointer"
                                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                >
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileHover={!isLoading ? { y: -2, boxShadow: '0 12px 32px rgba(47,123,255,0.32)' } : {}}
                            whileTap={!isLoading ? { scale: 0.98 } : {}}
                            transition={{ duration: 0.16 }}
                            className="w-full bg-primary text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(47,123,255,0.22)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 mt-2 cursor-pointer"
                        >
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                    Ingresando...
                                </span>
                            ) : (
                                <>
                                    {recovering ? 'Guardar contraseña' : 'Ingresar'}
                                    <ArrowRight size={15} />
                                </>
                            )}
                        </motion.button>
                    </form>

                    {/* Demo access */}
                    {!recovering && <div className="mt-7 pt-6 border-t border-white/[0.06]">
                        <p className="text-[11px] text-white/30 text-center mb-3">Acceso de demostración</p>
                        <div className="grid grid-cols-2 gap-2.5">
                            <motion.button
                                type="button"
                                onClick={() => handleDemoLogin('admin')}
                                whileHover={{ borderColor: 'rgba(47,123,255,0.4)', backgroundColor: 'rgba(47,123,255,0.06)' }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ duration: 0.15 }}
                                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text-muted text-[13px] font-medium cursor-pointer transition-colors duration-150"
                            >
                                <LayoutDashboard size={14} className="text-primary/70" />
                                Admin
                            </motion.button>
                            <motion.button
                                type="button"
                                onClick={() => handleDemoLogin('client')}
                                whileHover={{ borderColor: 'rgba(255,138,61,0.4)', backgroundColor: 'rgba(255,138,61,0.06)' }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ duration: 0.15 }}
                                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text-muted text-[13px] font-medium cursor-pointer transition-colors duration-150"
                            >
                                <User size={14} className="text-accent/70" />
                                Cliente
                            </motion.button>
                        </div>
                    </div>}
                </div>

                {/* Below card note */}
                <p className="text-center text-[11px] text-white/20 mt-5">
                    BoxExpress · Panamá · Tu casillero en Miami
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
