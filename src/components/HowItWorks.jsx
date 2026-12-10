import { WAREHOUSE } from '../config/business';

// Es una secuencia real (registro → compra → entrega), por eso lleva números.
const steps = [
    { place: `${WAREHOUSE.city}, ${WAREHOUSE.state}`, title: 'Abres tu casillero', desc: 'Te registras gratis y recibes tu dirección en Miami con tu número de casillero.' },
    { place: 'Tu tienda favorita', title: 'Compras como siempre', desc: 'En el checkout pones tu dirección de Miami. Amazon, Shein, eBay o la tienda que quieras.' },
    { place: 'Panamá', title: 'Lo recibes aquí', desc: 'Lo subimos al próximo vuelo y nos encargamos de la aduana. Lo retiras o te lo llevamos.' },
];

const HowItWorks = () => (
    <section id="como-funciona" className="py-20 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-4 max-w-7xl">
            <h2 className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em] max-w-[16ch]">
                Así llega tu compra a Panamá
            </h2>

            <ol className="mt-14 md:mt-20 grid md:grid-cols-3 gap-12 md:gap-8 relative">
                {/* La ruta: una línea que une las tres paradas */}
                <li className="hidden md:block absolute top-5 left-5 right-[calc(33.33%-1.25rem)] h-0.5 bg-gradient-to-r from-primary via-primary/50 to-primary/20" aria-hidden="true" />
                {steps.map((step, i) => (
                    <li key={step.title} className="relative flex md:block gap-5">
                        <span className="relative z-10 shrink-0 w-10 h-10 rounded-full bg-primary text-white font-display font-extrabold text-lg flex items-center justify-center ring-8 ring-background">
                            {i + 1}
                        </span>
                        <div className="md:mt-7">
                            <p className="text-sm text-primary font-semibold">{step.place}</p>
                            <h3 className="mt-1 font-display text-2xl font-bold text-white tracking-[-0.02em]">{step.title}</h3>
                            <p className="mt-3 text-text-muted leading-relaxed max-w-[34ch]">{step.desc}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

export default HowItWorks;
