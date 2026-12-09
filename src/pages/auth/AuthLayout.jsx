import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../components/Logo';
import ShippingLabel from '../../components/ShippingLabel';
import { BrandStrip } from '../../components/BrandMarquee';
import { supabase, SUPABASE_URL, SUPABASE_ANON_KEY } from '../../config/supabase';

// Ingresar / registrarse: formulario a la izquierda; a la derecha, la etiqueta de envío
// que recibe cada cliente (su dirección de Miami con casillero).
const AuthLayout = ({ children }) => (
    <div className="min-h-screen bg-background text-white lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <main className="min-h-screen flex flex-col px-6 sm:px-12 py-8">
            <Link to="/" className="text-white self-start hover:opacity-90 transition-opacity" aria-label="Urban Box — inicio">
                <Logo size="md" />
            </Link>
            <div className="flex-1 flex items-center py-10">
                <div className="w-full max-w-[400px] mx-auto">{children}</div>
            </div>
            <p className="text-xs text-text-faint">© {new Date().getFullYear()} Urban Box · Del mundo a Panamá</p>
        </main>

        <aside className="hidden lg:flex relative flex-col justify-center overflow-hidden m-3 rounded-[28px] bg-[#0B223D]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(23,126,249,0.35),transparent_55%)]" aria-hidden="true" />
            <div className="absolute inset-0 opacity-[0.07]" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.9) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

            <div className="relative px-14 xl:px-20">
                <h2 className="font-display text-[2.6rem] xl:text-5xl font-bold leading-[1.05] tracking-[-0.02em] max-w-lg">
                    Compra en USA.<br /><span className="text-primary">Recíbelo en Panamá.</span>
                </h2>
                <p className="mt-4 text-text-muted text-lg max-w-md">Al registrarte recibes tu propia etiqueta: pégala como Shipping Address y nosotros hacemos el resto.</p>

                <div className="relative mt-12 max-w-[440px]">
                    <div className="absolute -inset-4 rounded-3xl border border-white/10 rotate-[3deg]" aria-hidden="true" />
                    <ShippingLabel className="rotate-[-2.5deg]" />
                </div>
            </div>

            <div className="relative mt-14">
                <p className="px-14 xl:px-20 mb-4 text-sm text-white/50">Funciona con Amazon, Shein, Nike y cualquier tienda de USA.</p>
                <BrandStrip />
            </div>
        </aside>
    </div>
);

export const AuthHeading = ({ title, subtitle }) => (
    <div className="mb-8">
        <h1 className="font-display text-[2rem] font-bold leading-tight tracking-[-0.02em]">{title}</h1>
        {subtitle && <p className="text-text-muted mt-2">{subtitle}</p>}
    </div>
);

// Botón de Google: solo aparece si Google está activado en Supabase (Authentication → Providers).
export const GoogleButton = ({ label = 'Continuar con Google' }) => {
    const [enabled, setEnabled] = useState(false);
    const [error, setError] = useState(null);
    useEffect(() => {
        fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_ANON_KEY } })
            .then(r => r.json()).then(s => setEnabled(Boolean(s.external?.google))).catch(() => {});
    }, []);
    if (!enabled) return null;

    const go = async () => {
        setError(null);
        const { error: err } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: `${window.location.origin}/login` },
        });
        if (err) setError('No se pudo abrir Google. Intenta con tu correo.');
    };

    return (
        <div className="mb-6">
            <button type="button" onClick={go} className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-[#1f1f1f] font-semibold text-sm hover:bg-white/90 transition-colors">
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                {label}
            </button>
            {error && <p role="alert" className="text-[13px] text-danger mt-2">{error}</p>}
            <div className="flex items-center gap-3 mt-6 text-xs text-text-faint"><span className="h-px flex-1 bg-white/10" />o con tu correo<span className="h-px flex-1 bg-white/10" /></div>
        </div>
    );
};

export default AuthLayout;
