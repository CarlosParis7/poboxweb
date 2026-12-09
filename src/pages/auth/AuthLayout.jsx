import React from 'react';
import { Link } from 'react-router-dom';
import Logo, { LogoMark } from '../../components/Logo';
import { BrandStrip } from '../../components/BrandMarquee';
import { RATES } from '../../config/business';

// Pantalla dividida para ingresar y registrarse: marca a la izquierda, formulario a la derecha.
const AuthLayout = ({ children }) => (
    <div className="min-h-screen bg-background text-white lg:grid lg:grid-cols-[1.05fr_1fr]">
        <aside className="hidden lg:flex relative flex-col overflow-hidden bg-gradient-to-br from-[#0B223D] via-[#08182D] to-[#050C17] border-r border-white/10">
            <div className="absolute inset-0 opacity-[0.05]" aria-hidden="true" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />
            <div className="absolute -left-40 top-1/3 w-[520px] h-[520px] rounded-full bg-primary/20 blur-[130px]" aria-hidden="true" />
            <LogoMark className="absolute -right-24 -bottom-16 h-[460px] w-auto text-white opacity-[0.04] rotate-[-8deg]" />

            <div className="relative px-14 pt-12">
                <Link to="/" className="inline-block text-white hover:opacity-90 transition-opacity" aria-label="Urban Box — inicio">
                    <Logo size="md" tagline />
                </Link>
            </div>

            <div className="relative flex-1 flex flex-col justify-center px-14">
                <p className="font-mono text-xs tracking-[0.3em] text-primary mb-6">MIA ✈ PTY · SALIDAS DIARIAS</p>
                <h2 className="font-brand font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-[clamp(3.2rem,6vw,5.6rem)]">
                    Del mundo<br />
                    <span className="text-transparent" style={{ WebkitTextStroke: '2px #177EF9' }}>a Panamá</span>
                </h2>
                <p className="mt-6 max-w-md text-lg text-text-muted leading-relaxed">
                    Tu casillero en Miami, gratis. Compra en cualquier tienda de USA y lo recibes en 2 a 3 días.
                </p>
                <dl className="mt-10 flex gap-3">
                    {[['$0', 'casillero'], ['2–3', 'días'], [`$${RATES.silver.toFixed(2)}`, 'por libra']].map(([v, l]) => (
                        <div key={l} className="px-5 py-3 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
                            <dt className="sr-only">{l}</dt>
                            <dd className="font-brand font-extrabold text-xl leading-none">{v}</dd>
                            <dd className="text-xs text-text-muted mt-1">{l}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="relative pb-10">
                <p className="px-14 mb-5 font-mono text-[11px] tracking-[0.3em] text-white/35">{'// COMPRA DONDE YA COMPRAS'}</p>
                <BrandStrip />
            </div>
            <div className="relative h-1 bg-gradient-to-r from-primary via-primary/40 to-transparent" aria-hidden="true" />
        </aside>

        <main className="min-h-screen flex flex-col items-center justify-center px-5 py-10 relative">
            <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(23,126,249,0.12),transparent_70%)] pointer-events-none" aria-hidden="true" />
            <Link to="/" className="lg:hidden mb-10 text-white relative" aria-label="Urban Box — inicio"><Logo size="lg" tagline /></Link>
            <div className="w-full max-w-[400px] relative">{children}</div>
        </main>
    </div>
);

export const AuthHeading = ({ eyebrow, title, subtitle }) => (
    <div className="text-center mb-8">
        <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-primary mb-3">{eyebrow}</p>
        <h1 className="font-brand font-extrabold uppercase text-[1.9rem] leading-none tracking-[-0.02em]">{title}</h1>
        {subtitle && <p className="text-text-muted text-sm mt-3">{subtitle}</p>}
    </div>
);

export default AuthLayout;
