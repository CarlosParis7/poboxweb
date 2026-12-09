import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { RATES, whatsappUrl } from '../config/business';

const ease = [0.22, 1, 0.36, 1];

const TIERS = [
    {
        name: 'Silver',
        price: '$' + RATES.silver.toFixed(2),
        unit: 'por libra',
        note: 'Real o volumétrica',
        features: [
            'Casillero gratis en Miami',
            '2 a 3 días Miami → Panamá',
            'Salidas diarias aseguradas',
            'Soporte por WhatsApp',
        ],
        recommended: false,
        badge: null,
    },
    {
        name: 'Silver One',
        price: '$' + RATES.silverOne.toFixed(2),
        unit: 'por libra real',
        note: 'Sin cobro volumétrico',
        features: [
            'Solo pagas peso real',
            'Envío prioritario',
            'Salidas diarias prioritarias',
            'Gestión de Aduanas incluida',
            'Soporte prioritario por WhatsApp',
        ],
        recommended: true,
        badge: 'Más popular',
    },
    {
        name: 'A medida',
        price: 'Custom',
        unit: 'según volumen',
        note: 'Estudiantes y empresas',
        features: [
            'Tarifas para Futura Mamá',
            'Descuentos para Estudiantes',
            'Planes para Emprendedores',
            'Carga consolidada',
        ],
        recommended: false,
        badge: null,
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 36, filter: 'blur(4px)' },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { delay: i * 0.12, duration: 0.52, ease },
    }),
};

const PricingCard = ({ tier, onSelect, index, inView }) => {
    const { name, price, unit, note, features, recommended, badge } = tier;

    return (
        <motion.div
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            whileHover={recommended
                ? { y: -6, boxShadow: '0 28px 64px -12px rgba(255,138,61,0.25)' }
                : { y: -4, boxShadow: '0 20px 48px -12px rgba(23,126,249,0.14)' }
            }
            transition={{ duration: 0.22, ease }}
            className={`relative flex flex-col rounded-2xl p-7 cursor-default
                ${recommended
                    ? 'bg-[#111827] border border-accent/40'
                    : 'bg-[#0A1424] border border-white/[0.08]'
                }`}
            style={recommended ? { boxShadow: '0 8px 32px -8px rgba(255,138,61,0.18)' } : undefined}
        >
            {/* Badge */}
            {badge && (
                <span className="absolute -top-3 left-5 px-3 py-1 rounded-full bg-accent text-background text-[11px] font-bold tracking-wide shadow-lg shadow-accent/30">
                    {badge}
                </span>
            )}

            {/* Header */}
            <div className="mb-6">
                <p className={`text-sm font-semibold mb-3 ${recommended ? 'text-accent-soft' : 'text-text-faint'}`}>
                    {name}
                </p>
                <div className="flex items-end gap-1.5">
                    <span className={`font-display font-bold leading-none tabular-nums ${price === 'Custom' ? 'text-3xl' : 'text-4xl'} ${recommended ? 'text-white' : 'text-white'}`}
                        style={{ letterSpacing: '-0.03em' }}>
                        {price}
                    </span>
                    <span className="text-text-faint text-sm mb-0.5">{unit}</span>
                </div>
                <p className="text-[12px] text-text-faint mt-1.5">{note}</p>
            </div>

            {/* Divider */}
            <div className={`h-px mb-6 ${recommended ? 'bg-accent/20' : 'bg-white/[0.06]'}`} />

            {/* Features */}
            <ul className="flex flex-col gap-3 flex-1 mb-8">
                {features.map((feat, i) => (
                    <motion.li
                        key={i}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -6 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.12 + 0.18 + i * 0.05, duration: 0.3, ease: 'easeOut' }}
                    >
                        <span className={`mt-0.5 shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center
                            ${recommended ? 'bg-accent/20 text-accent' : 'bg-primary/15 text-primary'}`}>
                            <Check size={10} strokeWidth={3} />
                        </span>
                        <span className="text-sm text-text-muted leading-snug">{feat}</span>
                    </motion.li>
                ))}
            </ul>

            {/* CTA */}
            <motion.button
                onClick={onSelect}
                whileHover={recommended
                    ? { boxShadow: '0 8px 24px rgba(255,138,61,0.35)' }
                    : { backgroundColor: 'rgba(255,255,255,0.08)' }
                }
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors duration-200
                    ${recommended
                        ? 'bg-accent text-background shadow-lg shadow-accent/20'
                        : 'bg-white/[0.05] text-white border border-white/10'
                    }`}
            >
                {price === 'Custom' ? 'Contáctanos' : 'Elegir tarifa'}
                {recommended && (
                    <motion.span
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <ArrowRight size={15} />
                    </motion.span>
                )}
            </motion.button>
        </motion.div>
    );
};

const Pricing = ({ onOpenModal }) => {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { once: true, margin: '-80px' });

    return (
        <section id="tarifas" ref={sectionRef} className="py-16 md:py-28 px-4 relative overflow-hidden">
            <div className="container mx-auto relative max-w-5xl">

                <motion.div
                    className="text-center mb-12 md:mb-16 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.55, ease }}
                >
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4"
                        style={{ textWrap: 'balance', letterSpacing: '-0.02em' }}>
                        Tarifas <span className="text-primary">simples y claras</span>
                    </h2>
                    <p className="text-text-muted text-base md:text-lg max-w-xl mx-auto" style={{ textWrap: 'pretty' }}>
                        Sin costos ocultos ni contratos. Pagas solo por lo que traes.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-5 items-start">
                    {TIERS.map((tier, i) => (
                        <PricingCard
                            key={tier.name}
                            tier={tier}
                            index={i}
                            inView={inView}
                            onSelect={tier.price === 'Custom' ? () => window.open(whatsappUrl('Hola, quiero una tarifa a medida.'), '_blank', 'noopener') : onOpenModal}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
