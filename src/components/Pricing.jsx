import { RATES, whatsappUrl } from '../config/business';
import { useT } from '../i18n/prefs';

const PLANS = ['Aéreo', 'Marítimo', 'Revendedor'];
const ROWS = [
    ['Precio', [
        ['${n} la libra', RATES.pound],
        RATES.cubicFoot ? ['${n} el pie cúbico', RATES.cubicFoot] : 'Por confirmar',
        'A tu medida',
    ]],
    ['Cómo se cobra', ['Solo el peso real, sin peso volumétrico', 'Por pie cúbico, según el tamaño de la caja', 'Tarifa especial según cuánto traes cada mes']],
    ['Conviene para', ['Tus compras de todos los días: ropa, zapatos, electrónicos', 'Cosas grandes o pesadas: muebles, llantas, mercancía', 'Revendedores, tiendas y clientes que compran seguido']],
    ['Salida', ['Diaria', 'Consolidada por barco', 'Aérea o marítima, con atención directa por WhatsApp']],
];

const Pricing = ({ onOpenModal }) => {
    const t = useT();
    return (
    <section id="tarifas" className="py-20 md:py-32">
        <div className="container mx-auto px-6 md:px-4 max-w-7xl">
            <h2 className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em]">
                {t('Cuánto cuesta')}
            </h2>
            <p className="mt-5 text-text-muted text-lg max-w-[46ch]">
                {t('Sin peso volumétrico y sin mensualidad: el casillero es gratis.')}
            </p>

            <div className="mt-14 grid grid-cols-3 md:grid-cols-[180px_1fr_1fr_1fr] gap-x-4 md:gap-x-10">
                <div className="hidden md:block" />
                {PLANS.map((p) => (
                    <h3 key={p} className="font-display text-lg sm:text-2xl md:text-3xl font-extrabold text-white pb-5 border-b border-white/20 tracking-[-0.02em]">{t(p)}</h3>
                ))}
                {ROWS.map(([label, cells]) => (
                    <div key={label} className="contents">
                        <div className="col-span-3 md:col-span-1 pt-5 md:py-5 text-sm text-text-faint md:border-b md:border-white/[0.07] md:flex md:items-center">{t(label)}</div>
                        {cells.map((c, i) => (
                            <div key={i} className={`py-3 md:py-5 border-b border-white/[0.07] leading-snug md:leading-relaxed ${label === 'Precio' ? 'font-display text-lg sm:text-2xl md:text-[2rem] font-bold text-white tracking-[-0.02em]' : 'text-sm md:text-base text-text-main'}`}>
                                {Array.isArray(c) ? t(c[0], { n: c[1].toFixed(2) }) : t(c)}
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="mt-10 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
                <button onClick={onOpenModal} className="bg-primary hover:bg-primary-glow text-snow px-8 py-4 rounded-xl font-bold transition-colors">
                    {t('Abrir casillero gratis')}
                </button>
                <p className="text-text-muted">
                    {t('¿Revendes o compras seguido?')}{' '}
                    <a href={whatsappUrl(t('Hola, quiero la tarifa de revendedor.'))} target="_blank" rel="noreferrer" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-primary">
                        {t('Pide tu tarifa de revendedor')}
                    </a>
                </p>
            </div>
        </div>
    </section>
    );
};

export default Pricing;
