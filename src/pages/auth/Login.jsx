import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('admin@boxexpress.com');
    const [password, setPassword] = useState('demo123');

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulator delay
        setTimeout(() => {
            setIsLoading(false);

            // Set simple persistence
            localStorage.setItem('boxexpress_auth', 'true');

            // Simple logic: if email contains "admin" go to corporate dashboard, else client dashboard
            if (email.includes('admin')) {
                navigate('/app/dashboard');
            } else {
                navigate('/client/dashboard');
            }

            // Force a storage event for the header to pick up (if needed in same window context)
            window.dispatchEvent(new Event('storage'));
        }, 1500);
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
                        <button type="button" className="text-primary hover:text-white transition-colors">¿Olvidaste tu contraseña?</button>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-primary hover:bg-primary-glow text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all flex items-center justify-center gap-2"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : <>Ingresar <ArrowRight size={18} /></>}
                    </button>
                </form>

                <div className="mt-8 text-center pt-8 border-t border-white/10">
                    <button
                        type="button"
                        onClick={() => {
                            localStorage.setItem('boxexpress_auth', 'true');
                            navigate('/app/dashboard');
                        }}
                        className="w-full mb-4 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2"
                    >
                        🚀 Acceso Demo (Admin)
                    </button>
                    <p className="text-text-muted text-sm">¿Aún no tienes casillero?</p>
                    <a href="/" className="text-primary font-bold hover:text-white transition-colors mt-2 inline-block">Crear cuenta gratis</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
