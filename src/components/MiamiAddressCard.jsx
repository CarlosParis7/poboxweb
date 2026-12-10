import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { WAREHOUSE } from '../config/business';
import ShippingLabel from './ShippingLabel';

// Los campos con el nombre que usan Amazon y casi todas las tiendas de USA.
const FIELDS = [
    { label: 'Full name', value: 'Tu nombre + BOXU y tu número', copy: null },
    { label: 'Street address', value: WAREHOUSE.street },
    { label: 'City', value: WAREHOUSE.city },
    { label: 'State', value: 'Florida (FL)', copy: WAREHOUSE.state },
    { label: 'ZIP code', value: WAREHOUSE.zip },
    { label: 'Phone', value: WAREHOUSE.phone },
];

const MiamiAddressCard = ({ onOpenModal }) => {
    const [copied, setCopied] = useState(null);

    const copy = (field) => {
        navigator.clipboard?.writeText(field.copy ?? field.value);
        setCopied(field.label);
        setTimeout(() => setCopied(null), 1800);
    };

    return (
        <section id="direccion" className="relative bg-[#E6ECF3] text-[#0B223D] py-20 md:py-28 overflow-hidden">
            <div className="container mx-auto px-6 md:px-4 max-w-7xl grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-20 items-center">

                <div className="order-2 lg:order-1">
                    <ShippingLabel className="max-w-[520px] mx-auto -rotate-2 shadow-[0_40px_80px_-30px_rgba(11,34,61,0.55)]" />
                    <p className="mt-8 text-center text-sm text-[#0B223D]/60">Tu número de casillero llega al registrarte.</p>
                </div>

                <div className="order-1 lg:order-2">
                    <h2 className="font-display font-extrabold text-[2.25rem] md:text-[3rem] leading-[1.02] tracking-[-0.03em] max-w-[14ch]">
                        La dirección que pones al comprar
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-[#0B223D]/75 max-w-[42ch]">
                        Úsala como Shipping Address en cualquier tienda de USA. Escribe siempre tu casillero junto a tu nombre: así sabemos que el paquete es tuyo.
                    </p>

                    <dl className="mt-8 divide-y divide-[#0B223D]/10 border-y border-[#0B223D]/10">
                        {FIELDS.map((f) => (
                            <div key={f.label} className="flex items-center gap-4 py-3">
                                <dt className="w-28 sm:w-32 shrink-0 text-sm text-[#0B223D]/55">{f.label}</dt>
                                <dd className="flex-1 font-semibold">{f.value}</dd>
                                {f.copy !== null && (
                                    <button
                                        type="button"
                                        onClick={() => copy(f)}
                                        aria-label={`Copiar ${f.label}`}
                                        className="p-2 -m-2 rounded-lg text-[#0B223D]/45 hover:text-[#177EF9] focus-visible:text-[#177EF9] transition-colors"
                                    >
                                        {copied === f.label ? <Check size={17} className="text-[#177EF9]" /> : <Copy size={17} />}
                                    </button>
                                )}
                            </div>
                        ))}
                    </dl>

                    <button onClick={onOpenModal} className="mt-9 bg-[#0B223D] hover:bg-[#177EF9] text-white px-8 py-4 rounded-xl font-bold transition-colors">
                        Obtener mi dirección
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MiamiAddressCard;
