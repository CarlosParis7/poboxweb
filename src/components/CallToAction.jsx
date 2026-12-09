import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { whatsappUrl, RATES } from '../config/business';
import { motion, useInView } from 'framer-motion';

const STATS = [
    { value: '$0', unit: 'casillero', sub: 'gratis, sin mensualidad' },
    { value: '2–3', unit: 'días', sub: 'de Miami a Panamá' },
    { value: '$' + RATES.silver.toFixed(2), unit: 'por libra', sub: 'tarifa Silver' },
];

const ease = [0.22, 1, 0.36, 1];

const CallToAction = ({ onOpenModal }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    return (
        <section ref={ref} className="py-24 md:py-32 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <motion.h2
                        initial={{ opacity: 0, y: 28 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, ease }}
                        className="font-display text-4xl md:text-[3.5rem] font-bold text-white leading-[1.1] mb-6"
                        style={{ letterSpacing: '-0.022em', textWrap: 'balance' }}
                    >
                        Tu casillero en Miami,{' '}
                        <span className="text-accent">sin complicaciones.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.55, ease, delay: 0.1 }}
                        className="text-text-muted text-lg leading-relaxed max-w-xl mx-auto"
                        style={{ textWrap: 'pretty' }}
                    >
                        Abre tu dirección de Miami hoy y recibe paquetes de cualquier tienda en Estados Unidos directo a Panamá.
                    </motion.p>
                </div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, ease, delay: 0.18 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
                >
                    <motion.button
                        onClick={onOpenModal}
                        whileHover={{ y: -2, boxShadow: '0 16px 48px rgba(23,126,249,0.35)' }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="group relative bg-primary text-white px-8 py-4 rounded-2xl font-bold text-base flex flex-col items-center shadow-[0_4px_24px_rgba(23,126,249,0.25)]"
                    >
                        <span className="flex items-center gap-2">
                            Abrir mi casillero gratis
                            <motion.span
                                animate={{ x: [0, 3, 0] }}
                                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <ArrowRight size={17} />
                            </motion.span>
                        </span>
                        <span className="text-[11px] font-normal opacity-75 mt-0.5 tracking-wide">
                            Sin mensualidades · Registro en 1 minuto
                        </span>
                    </motion.button>

                    <motion.a
                        href={whatsappUrl()}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -1, borderColor: 'rgba(37,211,102,0.5)', color: '#25D366' }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center gap-2.5 text-text-muted px-7 py-4 rounded-2xl bg-white/[0.04] border border-white/10 font-medium text-sm"
                        style={{ willChange: 'border-color, color' }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ color: '#25D366' }}>
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                            <path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.885.525 3.645 1.436 5.15L2 22l4.984-1.404A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 11.999 2zm0 18a8 8 0 01-4.098-1.13l-.293-.175-3.046.858.863-3.142-.19-.305A8 8 0 1120 12a7.966 7.966 0 01-8.001 8z" />
                        </svg>
                        Escríbenos por WhatsApp
                    </motion.a>
                </motion.div>

                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, ease, delay: 0.28 }}
                    className="max-w-2xl mx-auto"
                >
                    <div className="border-t border-white/[0.07] pt-10 flex items-stretch justify-center">
                        {STATS.map(({ value, unit, sub }, i) => (
                            <React.Fragment key={i}>
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.45, ease, delay: 0.32 + i * 0.09 }}
                                    className="flex flex-col items-center text-center px-8 md:px-12 first:pl-0 last:pr-0"
                                >
                                    <span className="text-[2rem] md:text-[2.25rem] font-bold text-white leading-none tracking-tight tabular-nums">
                                        {value}
                                    </span>
                                    <span className="text-[13px] font-semibold text-primary/80 mt-1 tracking-wide">
                                        {unit}
                                    </span>
                                    <span className="text-[11px] text-text-faint mt-0.5 leading-snug max-w-[100px]">
                                        {sub}
                                    </span>
                                </motion.div>
                                {i < STATS.length - 1 && (
                                    <div className="self-stretch w-px bg-white/[0.08] mx-1" aria-hidden="true" />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
