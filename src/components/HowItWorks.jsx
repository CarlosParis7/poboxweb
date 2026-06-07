import React from 'react';
import { UserPlus, ShoppingCart, Home, ArrowRight, Plane } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const steps = [
    {
        icon: UserPlus,
        title: "Abre tu casillero gratis",
        desc: "Obtén tu dirección física en Miami al instante, sin costo de apertura ni mensualidad.",
        place: "Miami, FL"
    },
    {
        icon: ShoppingCart,
        title: "Compra donde quieras",
        desc: "Usa tu nueva dirección en el checkout de tus tiendas de USA, China y el mundo.",
        place: "En línea"
    },
    {
        icon: Home,
        title: "Recibe en Panamá",
        desc: "Gestionamos vuelo y aduana. Recibe en tus manos o retira en la sucursal más cercana.",
        place: "Panamá"
    }
];

const HowItWorks = ({ onOpenModal }) => {
    const reduce = useReducedMotion();

    return (
        <section id="como-funciona" className="py-16 md:py-28 relative overflow-hidden">

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-14 md:mb-20 max-w-2xl mx-auto">
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white text-balance mb-4" style={{ letterSpacing: '-0.02em' }}>
                        De Miami a tu puerta en <span className="text-accent">3 pasos</span>
                    </h2>
                    <p className="text-text-muted text-lg">
                        Es más fácil de lo que imaginas. Tu primer envío empieza hoy mismo.
                    </p>
                </div>

                <div className="relative max-w-6xl mx-auto">
                    {/* Route line: the dashed flight path that connects the three stops */}
                    <div className="hidden md:block absolute top-[44px] left-[16.66%] right-[16.66%] z-0" aria-hidden="true">
                        <div className="relative h-px">
                            <div className="absolute inset-0 border-t-2 border-dashed border-white/10" />
                            {!reduce && (
                                <motion.div
                                    initial={{ left: '0%', opacity: 0 }}
                                    whileInView={{ left: '100%', opacity: [0, 1, 1, 0] }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.4 }}
                                    className="absolute -top-[11px] text-accent"
                                >
                                    <Plane size={22} className="-rotate-12 fill-accent/20" />
                                </motion.div>
                            )}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10 md:gap-8 relative z-10">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={reduce ? false : { opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.15 }}
                                className="group flex flex-col items-center text-center"
                            >
                                {/* Numbered stop marker */}
                                <div className="relative mb-7">
                                    <div className="w-[88px] h-[88px] rounded-full bg-surface border border-white/10 flex items-center justify-center text-primary transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
                                        <step.icon size={34} strokeWidth={1.75} />
                                    </div>
                                    <span className="absolute -top-2 -right-1 w-8 h-8 rounded-full bg-accent text-background text-sm font-extrabold flex items-center justify-center shadow-lg shadow-accent/30 ring-4 ring-background">
                                        {idx + 1}
                                    </span>
                                </div>

                                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary/80 mb-2">
                                    {step.place}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                                <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-xs">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="mt-14 md:mt-20 flex justify-center gap-4 flex-wrap">
                    <button
                        onClick={onOpenModal}
                        className="px-8 py-4 bg-primary hover:bg-primary-glow text-white rounded-full font-bold text-lg shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
                    >
                        Empieza gratis hoy
                        <ArrowRight size={20} />
                    </button>
                    <a
                        href="#tarifas"
                        className="px-8 py-4 bg-transparent border border-white/10 text-white rounded-full font-bold text-lg hover:bg-white/5 transition-all duration-300"
                    >
                        Ver tarifas
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
