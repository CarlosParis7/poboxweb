import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../components/Logo';
import ShippingLabel from '../../components/ShippingLabel';
import { BrandStrip } from '../../components/BrandMarquee';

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

export default AuthLayout;
