import { RATES, whatsappUrl } from '../config/business';

const PLANS = ['Silver', 'Silver One'];
const ROWS = [
    ['Precio', [`$${RATES.silver.toFixed(2)} la libra`, `$${RATES.silverOne.toFixed(2)} la libra`]],
    ['Cómo se cobra', ['El mayor entre el peso real y el volumétrico', 'Solo el peso real, aunque la caja sea grande']],
    ['Conviene para', ['Cosas pequeñas y pesadas: ropa, zapatos, electrónicos', 'Cajas grandes y livianas: almohadas, juguetes, decoración']],
    ['Salida', ['Diaria', 'Prioritaria, con soporte prioritario']],
];

const Pricing = ({ onOpenModal }) => (
    <section id="tarifas" className="py-20 md:py-32">
        <div className="container mx-auto px-6 md:px-4 max-w-7xl">
            <h2 className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em]">
                Cuánto cuesta
            </h2>
            <p className="mt-5 text-text-muted text-lg max-w-[46ch]">
                Pagas por libra y nada más: el casillero es gratis y no hay mensualidad.
            </p>

            <div className="mt-14 grid grid-cols-2 md:grid-cols-[200px_1fr_1fr] gap-x-6 md:gap-x-10">
                <div className="hidden md:block" />
                {PLANS.map((p) => (
                    <h3 key={p} className="font-display text-2xl md:text-3xl font-extrabold text-white pb-5 border-b border-white/20 tracking-[-0.02em]">{p}</h3>
                ))}
                {ROWS.map(([label, cells]) => (
                    <div key={label} className="contents">
                        <div className="col-span-2 md:col-span-1 pt-5 md:py-5 text-sm text-text-faint md:border-b md:border-white/[0.07] md:flex md:items-center">{label}</div>
                        {cells.map((c, i) => (
                            <div key={i} className={`py-3 md:py-5 border-b border-white/[0.07] leading-relaxed ${label === 'Precio' ? 'font-display text-2xl md:text-[2rem] font-bold text-white tracking-[-0.02em]' : 'text-text-main'}`}>
                                {c}
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="mt-10 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
                <button onClick={onOpenModal} className="bg-primary hover:bg-primary-glow text-white px-8 py-4 rounded-xl font-bold transition-colors">
                    Abrir casillero gratis
                </button>
                <p className="text-text-muted">
                    ¿Empresa, emprendedor o estudiante?{' '}
                    <a href={whatsappUrl('Hola, quiero una tarifa a medida.')} target="_blank" rel="noreferrer" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-primary">
                        Pide una tarifa a medida
                    </a>
                </p>
            </div>
        </div>
    </section>
);

export default Pricing;
