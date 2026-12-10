import React, { Suspense, lazy, useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useInView } from 'framer-motion';
import { RATES } from '../config/business';
import ErrorBoundary from './ErrorBoundary';

const Spline = lazy(() => import('@splinetool/react-spline'));

const ease = [0.22, 1, 0.36, 1];

const Hero = ({ onOpenModal }) => {
    // Al bajar, el paquete despega en diagonal hacia Panamá y se aleja.
    const ref = useRef(null);
    const still = useReducedMotion();
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const x = useTransform(p, [0, 1], [0, still ? 0 : 320]);
    const y = useTransform(p, [0, 1], [0, still ? 0 : -140]);
    const scale = useTransform(p, [0, 1], [1, still ? 1 : 0.55]);
    const rotate = useTransform(p, [0, 1], [0, still ? 0 : 10]);
    const fade = useTransform(p, [0.55, 0.95], [1, 0]);

    // El 3D pesa ~1.3 MB: se pide cuando el navegador queda libre, para que el texto pinte primero.
    // Con "ahorro de datos" activado no se carga.
    const [load3d, setLoad3d] = useState(false);

    // Fuera de pantalla el 3D se pausa: deja de dibujar 60 veces por segundo mientras lees el resto.
    const app = useRef(null);
    const onScreen = useInView(ref, { margin: '100px 0px' });
    useEffect(() => { if (app.current) onScreen ? app.current.play() : app.current.stop(); }, [onScreen]);
    useEffect(() => {
        if (navigator.connection?.saveData) return;
        const go = () => setLoad3d(true);
        if (window.requestIdleCallback) {
            const id = requestIdleCallback(go, { timeout: 1500 });
            return () => cancelIdleCallback(id);
        }
        const t = setTimeout(go, 600);
        return () => clearTimeout(t);
    }, []);

    return (
    <section ref={ref} id="inicio" className="relative flex flex-col justify-center pt-10 pb-10 md:pt-14 md:pb-14 lg:pt-12 overflow-hidden">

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
                <div className="flex flex-col items-start">
                    <motion.h1
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease }}
                        className="font-display font-extrabold text-white leading-[0.98]"
                        style={{ fontSize: 'clamp(2.75rem, 6.2vw, 5rem)', letterSpacing: '-0.035em', textWrap: 'balance' }}
                    >
                        Compra en el mundo, recibe en Panamá.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease, delay: 0.1 }}
                        className="mt-6 text-text-muted text-lg md:text-xl leading-relaxed max-w-[38ch]"
                        style={{ textWrap: 'pretty' }}
                    >
                        Te damos una dirección en Miami para tus compras de Amazon, Shein o cualquier tienda. Nosotros las traemos a Panamá.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease, delay: 0.2 }}
                        className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 w-full sm:w-auto"
                    >
                        <button
                            onClick={onOpenModal}
                            className="bg-primary hover:bg-primary-glow text-white px-8 py-4 rounded-xl font-bold text-base transition-colors w-full sm:w-auto"
                        >
                            Abrir casillero gratis
                        </button>
                        <a href="#como-funciona" className="text-white font-semibold underline decoration-white/30 underline-offset-[6px] hover:decoration-primary transition-colors text-center sm:text-left">
                            Cómo funciona
                        </a>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.35 }}
                        className="mt-9 text-sm text-text-faint max-w-[44ch]"
                    >
                        Casillero gratis, sin mensualidad. Desde ${RATES.silver.toFixed(2)} la libra. Tu paquete llega en 2 a 3 días desde que entra a Miami.
                    </motion.p>
                </div>

                {/* Right: 3D Visual */}
                <div className="relative h-[340px] md:h-[480px] lg:h-[500px] flex items-center justify-center lg:justify-end w-full overflow-visible">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease, delay: 0.1 }}
                        className="absolute inset-0 w-[150%] h-[150%] left-[-25%] top-[-25%] pointer-events-none"
                        style={{ clipPath: 'inset(0px 0px 70px 0px)' }}
                    >
                        <motion.div className="absolute inset-0" style={{ x, y, scale, rotate, opacity: fade }}>
                        {/* Se dibuja al 75% y se amplía: ~45% menos píxeles por cuadro, casi igual de nítido */}
                        <div className="absolute left-1/2 top-1/2 w-3/4 h-3/4 -translate-x-1/2 -translate-y-1/2 scale-[1.3333]">
                        <ErrorBoundary fallback={null}>
                        <Suspense fallback={
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                            </div>
                        }>
                            {load3d && (
                                <Spline
                                    scene="https://prod.spline.design/5bPPYDp8gN0hCW04/scene.splinecode"
                                    htmlContentMode="none"
                                    onLoad={(a) => { app.current = a; if (!onScreen) a.stop(); }}
                                />
                            )}
                        </Suspense>
                        </ErrorBoundary>
                        </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

        </div>
    </section>
    );
};

export default Hero;
