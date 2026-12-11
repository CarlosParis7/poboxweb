import { useT } from '../i18n/prefs';
// Dos grupos con significado: lo que va en cada envío sin pagar extra, y lo que se pide aparte.
const GROUPS = [
    {
        title: 'Va incluido en cada envío',
        items: [
            ['Casillero en Miami', 'Sin costo de apertura ni mensualidad.'],
            ['Reempaque', 'Gratis, cuando la caja original es frágil o demasiado grande.'],
            ['Seguro de transporte', 'Todos los paquetes viajan asegurados.'],
        ],
    },
    {
        title: 'Cuando lo necesitas',
        items: [
            ['Consolidación', 'Juntamos varias compras en un solo envío para que pagues menos.'],
            ['Carga marítima', 'Para muebles y cosas grandes o pesadas.'],
            ['Tarifas a medida', 'Para empresas, emprendedores y estudiantes.'],
        ],
    },
];

const Services = () => {
    const t = useT();
    return (
    <section id="servicios" className="py-20 md:py-32">
        <div className="container mx-auto px-6 md:px-4 max-w-7xl">
            <h2 className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em] max-w-[18ch]">
                {t('Más que una dirección en Miami')}
            </h2>

            <div className="mt-14 grid md:grid-cols-2 gap-12 md:gap-16">
                {GROUPS.map((g) => (
                    <div key={g.title}>
                        <h3 className="text-text-muted font-semibold pb-4 border-b border-white/15">{t(g.title)}</h3>
                        <dl>
                            {g.items.map(([name, desc]) => (
                                <div key={name} className="py-5 border-b border-white/[0.07]">
                                    <dt className="font-display text-xl font-bold text-white tracking-[-0.01em]">{t(name)}</dt>
                                    <dd className="mt-1 text-text-muted leading-relaxed">{t(desc)}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                ))}
            </div>
        </div>
    </section>
    );
};

export default Services;
