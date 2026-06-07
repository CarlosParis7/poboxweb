import React, { Suspense, lazy } from 'react';
import { ArrowRight, PlaneTakeoff, MoveRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Spline = lazy(() => import('@splinetool/react-spline'));

const ease = [0.22, 1, 0.36, 1];

const Hero = ({ onOpenModal }) => (
    <section id="inicio" className="relative min-h-[88vh] flex flex-col justify-center pt-24 pb-12 md:pt-28 md:pb-20 overflow-hidden">

        {/* Hero background extras */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
            {/* Grid texture */}
            <div
                className="absolute inset-0 opacity-[0.015]"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
                    backgroundSize: '64px 64px',
                }}
            />
            {/* Bottom fade — blends shader into the flat dark sections below */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-background" />
        </div>

        <div className="container mx-auto px-6 md:px-4 max-w-7xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                {/* Left: Content */}
                <div className="flex flex-col items-start gap-6 md:gap-8 order-2 lg:order-1">

                    {/* Live flight badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="inline-flex items-center gap-0 rounded-2xl overflow-hidden border border-white/[0.09] bg-white/[0.03] text-[13px]"
                    >
                        {/* Origin */}
                        <div className="flex items-center gap-2 px-3.5 py-2.5">
                            <PlaneTakeoff size={13} className="text-primary shrink-0" strokeWidth={2} />
                            <span className="text-text-muted font-medium">Miami</span>
                        </div>

                        {/* Arrow connector */}
                        <div className="flex items-center px-1 text-white/15">
                            <MoveRight size={12} strokeWidth={1.5} />
                        </div>

                        {/* Destination */}
                        <div className="flex items-center gap-2 px-3.5 py-2.5">
                            {/* Panama flag SVG — no emoji */}
                            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-label="Panamá" xmlns="http://www.w3.org/2000/svg">
                                <rect width="8" height="6" fill="white"/>
                                <rect x="8" width="8" height="6" fill="#D21034"/>
                                <rect y="6" width="8" height="6" fill="#005293"/>
                                <rect x="8" y="6" width="8" height="6" fill="white"/>
                                <polygon points="4,1.5 4.5,3 6,3 4.8,3.8 5.2,5.2 4,4.3 2.8,5.2 3.2,3.8 2,3 3.5,3" fill="#D21034"/>
                                <polygon points="12,7.5 12.5,9 14,9 12.8,9.8 13.2,11.2 12,10.3 10.8,11.2 11.2,9.8 10,9 11.5,9" fill="#005293"/>
                            </svg>
                            <span className="text-text-muted font-medium">Panamá</span>
                        </div>

                        {/* Divider */}
                        <div className="w-px h-5 bg-white/[0.08]" />

                        {/* Live status */}
                        <div className="flex items-center gap-2 px-3.5 py-2.5">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                            </span>
                            <span className="text-success font-semibold text-[12px] tracking-wide">Salida hoy</span>
                        </div>
                    </motion.div>

                    {/* Heading — Syne display */}
                    <motion.h1
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease, delay: 0.08 }}
                        className="font-display font-bold leading-[1.06] text-white"
                        style={{ fontSize: 'clamp(2.6rem, 5.5vw, 3.75rem)', letterSpacing: '-0.022em', textWrap: 'balance' }}
                    >
                        Compra en el mundo,{' '}
                        <span className="text-accent">recibe en Panamá.</span>
                    </motion.h1>

                    {/* Body */}
                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease, delay: 0.16 }}
                        className="text-text-muted text-lg leading-relaxed max-w-[42ch]"
                        style={{ textWrap: 'pretty' }}
                    >
                        Abre tu{' '}
                        <strong className="text-white font-semibold">casillero en Miami gratis</strong>
                        {' '}y trae tus compras de Amazon, Shein, AliExpress y cualquier tienda. Sin trámites complicados.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease, delay: 0.24 }}
                        className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-1"
                    >
                        <motion.button
                            onClick={onOpenModal}
                            whileHover={{ y: -2, boxShadow: '0 16px 44px rgba(47,123,255,0.35)' }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ duration: 0.16 }}
                            className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(47,123,255,0.22)] w-full sm:w-auto cursor-pointer"
                        >
                            Abrir casillero gratis
                            <motion.span
                                animate={{ x: [0, 3, 0] }}
                                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <ArrowRight size={16} />
                            </motion.span>
                        </motion.button>

                        <a
                            href="#como-funciona"
                            className="group flex items-center justify-center gap-2 text-text-muted hover:text-white font-medium text-[15px] transition-colors px-5 py-4 rounded-xl border border-white/8 hover:border-white/20 hover:bg-white/[0.03] cursor-pointer"
                        >
                            ¿Cómo funciona?
                            <ArrowRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200" />
                        </a>
                    </motion.div>
                </div>

                {/* Right: 3D Visual */}
                <div className="relative order-1 lg:order-2 h-[420px] md:h-[520px] lg:h-[680px] flex items-center justify-center lg:justify-end w-full overflow-visible">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease, delay: 0.1 }}
                        className="absolute inset-0 w-[150%] h-[150%] left-[-25%] top-[-25%] pointer-events-none"
                        style={{ clipPath: 'inset(0px 0px 70px 0px)' }}
                    >
                        <Suspense fallback={
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                            </div>
                        }>
                            <Spline scene="https://prod.spline.design/5bPPYDp8gN0hCW04/scene.splinecode" />
                        </Suspense>
                    </motion.div>
                </div>
            </div>

            {/* Benefits strip — stat-forward, asymmetric */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease, delay: 0.36 }}
                className="mt-10 md:mt-14 flex flex-wrap items-stretch gap-px rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.07]"
            >
                {/* 1 — Free mailbox (wide, hero stat) */}
                <div className="flex-1 min-w-[180px] bg-background flex flex-col justify-between gap-3 px-5 py-4 group hover:bg-white/[0.02] transition-colors duration-200">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-faint">Casillero</span>
                    <div>
                        <p className="font-display font-bold text-white text-[1.6rem] leading-none" style={{ letterSpacing: '-0.03em' }}>
                            Gratis
                        </p>
                        <p className="text-[12px] text-text-faint mt-1 leading-snug">Dirección en Miami al instante</p>
                    </div>
                </div>

                {/* 2 — 48h delivery (number emphasis) */}
                <div className="flex-1 min-w-[160px] bg-background flex flex-col justify-between gap-3 px-5 py-4 group hover:bg-white/[0.02] transition-colors duration-200">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-faint">Entrega</span>
                    <div>
                        <p className="font-display font-bold text-white leading-none" style={{ fontSize: '1.6rem', letterSpacing: '-0.03em' }}>
                            48<span className="text-[1rem] text-text-muted font-medium ml-1">h</span>
                        </p>
                        <p className="text-[12px] text-text-faint mt-1 leading-snug">Vuelos diarios USA — Panamá</p>
                    </div>
                </div>

                {/* 3 — Live tracking (accent pulse dot) */}
                <div className="flex-1 min-w-[160px] bg-background flex flex-col justify-between gap-3 px-5 py-4 group hover:bg-white/[0.02] transition-colors duration-200">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-faint">Rastreo</span>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                            </span>
                            <p className="font-display font-bold text-white leading-none" style={{ fontSize: '1.6rem', letterSpacing: '-0.03em' }}>
                                En vivo
                            </p>
                        </div>
                        <p className="text-[12px] text-text-faint mt-1 leading-snug">Notificaciones en cada paso</p>
                    </div>
                </div>

                {/* 4 — Secure (accent color on value) */}
                <div className="flex-1 min-w-[160px] bg-background flex flex-col justify-between gap-3 px-5 py-4 group hover:bg-white/[0.02] transition-colors duration-200">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-faint">Seguridad</span>
                    <div>
                        <p className="font-display font-bold text-accent leading-none" style={{ fontSize: '1.6rem', letterSpacing: '-0.03em' }}>
                            100<span className="text-[1rem] font-medium ml-0.5">%</span>
                        </p>
                        <p className="text-[12px] text-text-faint mt-1 leading-snug">Paquetes protegidos</p>
                    </div>
                </div>
            </motion.div>
        </div>
    </section>
);

export default Hero;
