import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Lock, Mail, ArrowRight, Loader2, AlertTriangle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../config/supabase';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { signIn, user, role } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [resetSent, setResetSent] = useState(false);
    const [resetLoading, setResetLoading] = useState(false);

    // If already logged in, redirect immediately
    if (user && role) {
        const dest = role === 'admin' ? '/app/dashboard' : '/client/dashboard';
        navigate(dest, { replace: true });
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            await signIn(email, password);
            // AuthContext will update role → ProtectedRoute will handle redirect
            // But we can also navigate explicitly based on the intended destination
            const from = location.state?.from?.pathname;
            if (from) {
                navigate(from, { replace: true });
            }
            // Otherwise, onAuthStateChange in AuthContext handles it
            // and the next render will trigger the redirect above
        } catch (err) {
            console.error('Login error:', err);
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

    const fillDemoCredentials = (role) => {
        if (role === 'admin') {
            setEmail('admin@boxexpress.com');
            setPassword('demo123');
        } else {
            setEmail('cliente@boxexpress.com');
            setPassword('demo123');
        }
        setError(null);
    };

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
            </div>

            <div className="w-full max-w-md glass-card p-8 rounded-3xl relative z-10 border border-white/10 shadow-2xl">
                <div className="text-center mb-8">
                    <div className="inline-flex p-3 rounded-2xl bg-primary/10 text-primary mb-4">
                        <Box size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Bienvenido a BoxExpress</h1>
                    <p className="text-text-muted">Ingresa a tu cuenta para gestionar tus envíos.</p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 animate-in slide-in-from-top-2">
                        <AlertTriangle size={18} className="shrink-0" />
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}

                {/* Password Reset Success */}
                {resetSent && (
                    <div className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 animate-in slide-in-from-top-2">
                        <CheckCircle size={18} className="shrink-0" />
                        <p className="text-sm font-medium">Se envió un enlace de recuperación a tu correo.</p>
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-text-muted px-1">Correo Electrónico</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="tu@email.com"
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-text-muted px-1">Contraseña</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm px-1">
                        <label className="flex items-center gap-2 text-text-muted cursor-pointer">
                            <input type="checkbox" className="rounded bg-white/10 border-white/20 text-primary focus:ring-0" />
                            Recordarme
                        </label>
                        <button
                            type="button"
                            onClick={async () => {
                                if (!email) {
                                    setError('Ingresa tu correo primero para recuperar la contraseña.');
                                    return;
                                }
                                setResetLoading(true);
                                setError(null);
                                setResetSent(false);
                                try {
                                    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
                                        redirectTo: `${window.location.origin}/login`,
                                    });
                                    if (resetError) throw resetError;
                                    setResetSent(true);
                                } catch (err) {
                                    setError('No se pudo enviar el correo de recuperación. Verifica tu email.');
                                } finally {
                                    setResetLoading(false);
                                }
                            }}
                            disabled={resetLoading}
                            className="text-primary hover:text-white transition-colors"
                        >
                            {resetLoading ? 'Enviando...' : '¿Olvidaste tu contraseña?'}
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-primary hover:bg-primary-glow text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : <>Ingresar <ArrowRight size={18} /></>}
                    </button>
                </form>

                {/* Demo Access Buttons */}
                <div className="mt-8 text-center pt-8 border-t border-white/10">
                    <p className="text-text-muted text-xs uppercase tracking-wider font-bold mb-4">Acceso Demo</p>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={() => fillDemoCredentials('admin')}
                            className="bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2 text-sm"
                        >
                            🛡️ Admin
                        </button>
                        <button
                            type="button"
                            onClick={() => fillDemoCredentials('client')}
                            className="bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2 text-sm"
                        >
                            📦 Cliente
                        </button>
                    </div>
                    <p className="text-text-muted text-xs mt-4">Selecciona un rol para precargar credenciales de demo.</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
