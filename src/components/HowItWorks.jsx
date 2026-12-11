import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WAREHOUSE } from '../config/business';
import { LogoMark } from './Logo';
import { useT } from '../i18n/prefs';

// Es una secuencia real (registro → compra → entrega), por eso lleva números.
const steps = [
    { place: `${WAREHOUSE.city}, ${WAREHOUSE.state}`, title: 'Abres tu casillero', desc: 'Te registras gratis y recibes tu dirección en Miami con tu número de casillero.' },
    { place: 'Tu tienda favorita', title: 'Compras como siempre', desc: 'En el checkout pones tu dirección de Miami. Amazon, Shein, eBay o la tienda que quieras.' },
    { place: 'Panamá', title: 'Lo recibes aquí', desc: 'Lo subimos al próximo vuelo y nos encargamos de la aduana. Lo retiras o te lo llevamos.' },
];

const HowItWorks = () => {
    // La caja recorre la ruta al ritmo del scroll: horizontal en escritorio, vertical en móvil.
    const ref = useRef(null);
    const t = useT();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
    const p = useTransform(scrollYProgress, v => `${(v * 100).toFixed(2)}%`);

    return (
        <section id="como-funciona" className="py-20 md:py-32 relative">
            <div className="container mx-auto px-6 md:px-4 max-w-7xl">
                <h2 className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em] max-w-[16ch]">
                    {t('Así llega tu compra a Panamá')}
                </h2>

                <motion.ol ref={ref} style={{ '--p': p }} className="mt-14 md:mt-20 grid md:grid-cols-3 gap-12 md:gap-8 relative">
                    {/* La ruta: base tenue, tramo recorrido en azul y la caja viajando */}
                    <li aria-hidden="true" className="absolute left-5 top-5 bottom-10 w-0.5 md:bottom-auto md:w-auto md:h-0.5 md:right-[calc(33.33%-1.25rem)]">
                        <span className="absolute inset-0 bg-white/10" />
                        <span className="absolute left-0 top-0 w-full h-[var(--p)] md:h-full md:w-[var(--p)] bg-primary" />
                        <span className="absolute z-[5] left-1/2 top-[var(--p)] md:top-1/2 md:left-[var(--p)] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-background ring-1 ring-primary/50 shadow-[0_0_30px_rgba(23,126,249,0.45)] grid place-items-center">
                            <LogoMark className="h-5 w-auto text-white" />
                        </span>
                    </li>
                    {steps.map((step, i) => (
                        <li key={step.title} className="relative flex md:block gap-5">
                            <span className="relative z-10 shrink-0 w-10 h-10 rounded-full bg-primary text-snow font-display font-extrabold text-lg flex items-center justify-center ring-8 ring-background">
                                {i + 1}
                            </span>
                            <div className="md:mt-7">
                                <p className="text-sm text-primary font-semibold">{t(step.place)}</p>
                                <h3 className="mt-1 font-display text-2xl font-bold text-white tracking-[-0.02em]">{t(step.title)}</h3>
                                <p className="mt-3 text-text-muted leading-relaxed max-w-[34ch]">{t(step.desc)}</p>
                            </div>
                        </li>
                    ))}
                </motion.ol>
            </div>
        </section>
    );
};

export default HowItWorks;
