import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { RATES } from '../config/business';
import FlyingBox from './FlyingBox';
import { useT } from '../i18n/prefs';

const ease = [0.22, 1, 0.36, 1];

const Hero = ({ onOpenModal }) => {
    // Al bajar, el paquete despega en diagonal hacia Panamá y se aleja.
    const ref = useRef(null);
    const t = useT();
    const still = useReducedMotion();
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const travel = still ? 0 : Math.min(320, window.innerWidth * 0.25); // en móvil se mueve menos para no salirse
    const x = useTransform(p, [0, 1], [0, travel]);
    const y = useTransform(p, [0, 1], [0, still ? 0 : -140]);
    const scale = useTransform(p, [0, 1], [1, still ? 1 : 0.55]);
    const rotate = useTransform(p, [0, 1], [0, still ? 0 : 10]);
    const fade = useTransform(p, [0.55, 0.95], [1, 0]);

    return (
    <section ref={ref} id="inicio" className="relative flex flex-col justify-center pt-10 pb-10 md:pt-14 md:pb-14 lg:pt-12 overflow-hidden">

        {/* Hero background extras */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
            {/* Grid texture */}
            <div
                className="absolute inset-0 opacity-[0.015]"
                style={{
                    backgroundImage: 'linear-gradient(rgb(var(--ink) / 0.6) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--ink) / 0.6) 1px, transparent 1px)',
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
                        {t('Compra en el mundo, recibe en Panamá.')}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease, delay: 0.1 }}
                        className="mt-6 text-text-muted text-lg md:text-xl leading-relaxed max-w-[38ch]"
                        style={{ textWrap: 'pretty' }}
                    >
                        {t('Te damos una dirección en Miami para tus compras de Amazon, Shein o cualquier tienda. Nosotros las traemos a Panamá.')}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease, delay: 0.2 }}
                        className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 w-full sm:w-auto"
                    >
                        <button
                            onClick={onOpenModal}
                            className="bg-primary hover:bg-primary-glow text-snow px-8 py-4 rounded-xl font-bold text-base transition-colors w-full sm:w-auto"
                        >
                            {t('Abrir casillero gratis')}
                        </button>
                        <a href="#como-funciona" className="text-white font-semibold underline decoration-white/30 underline-offset-[6px] hover:decoration-primary transition-colors text-center sm:text-left">
                            {t('Cómo funciona')}
                        </a>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.35 }}
                        className="mt-9 text-sm text-text-faint max-w-[44ch]"
                    >
                        {t('Casillero gratis, sin mensualidad. ${price} la libra. Tu paquete llega en 2 a 3 días desde que entra a Miami.', { price: RATES.pound.toFixed(2) })}
                    </motion.p>
                </div>

                {/* Derecha: la caja de Urban Box en 3D; al bajar despega hacia Panamá */}
                <div className="relative h-[340px] md:h-[480px] lg:h-[500px] flex items-center justify-center w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.9, ease, delay: 0.15 }}
                        className="absolute inset-0 pointer-events-none"
                    >
                        <motion.div className="absolute inset-0 grid place-items-center" style={{ x, y, scale, rotate, opacity: fade }}>
                            <FlyingBox className="text-[13px] sm:text-[16px] lg:text-[19px] w-full h-full" />
                        </motion.div>
                    </motion.div>
                </div>
            </div>

        </div>
    </section>
    );
};

export default Hero;
