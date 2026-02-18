import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Package, Shield, Truck, Zap } from 'lucide-react';

const PricingTicket = ({ tier, price, unit, features, recommended = false, color = "border-white/10" }) => (
    <motion.div
        whileHover={{ scale: 1.01, x: 5 }}
        className={`relative w-full max-w-5xl mx-auto min-h-[140px] flex flex-col md:flex-row bg-[#0b1220] rounded-2xl border ${color} overflow-hidden group hover:border-primary/50 transition-colors shadow-lg`}
    >
        {/* Glow Effect for Recommended */}
        {recommended && (
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/20 blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        )}

        {/* Left Side: "Stamp" / Basic Info */}
        <div className="md:w-[250px] bg-[#0F172A] border-b md:border-b-0 md:border-r border-white/5 p-6 flex flex-col justify-center items-start relative overflow-hidden">
            {/* Thread/Barcode Visual */}
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />

            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{tier}</h3>
            <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl md:text-4xl font-bold text-white tracking-tight">{price}</span>
            </div>
            {unit && <span className="text-xs text-text-muted mt-1 uppercase tracking-wide opacity-80">{unit}</span>}

            {recommended && (
                <span className="mt-4 inline-flex px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest border border-primary/20">
                    Recomendado
                </span>
            )}
        </div>

        {/* Middle: Features "Manifest" */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-center relative">
            {/* Cut Line Visual */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-6 bg-[#020617] rounded-r-full border-y border-r border-white/5 md:block hidden" />

            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                {features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${recommended ? 'bg-primary/20 text-primary' : 'bg-white/5 text-gray-400'}`}>
                            <Check size={12} strokeWidth={3} />
                        </div>
                        <span className="text-sm text-gray-300 font-medium">{feature}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Right Side: Action */}
        <div className="md:w-[220px] bg-[#0F172A]/50 border-t md:border-t-0 md:border-l border-white/5 p-6 flex items-center justify-center relative">
            {/* Cut Line Visual Right */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-6 bg-[#020617] rounded-l-full border-y border-l border-white/5 md:block hidden" />

            <button className={`w-full py-3 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${recommended
                ? 'bg-primary hover:bg-primary-glow text-white shadow-lg hover:shadow-primary/25'
                : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}
            >
                Elegir Tarifa
                {recommended && <ArrowRight size={16} />}
            </button>
        </div>
    </motion.div>
);

const Pricing = () => {
    return (
        <section id="tarifas" className="py-16 md:py-24 px-4 relative">
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-r from-primary/5 via-transparent to-primary/5 -skew-y-3 pointer-events-none" />

            <div className="container mx-auto">
                <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6">
                        Tarifas <span className="text-primary">Simples y Claras</span>
                    </h2>
                    <p className="text-text-muted text-lg">
                        Sin costos ocultos ni contratos. Elige el plan que se ajuste a tu volumen de compras.
                    </p>
                </div>

                <div className="flex flex-col gap-6">
                    {/* Silver */}
                    <PricingTicket
                        tier="Tarifa Silver"
                        price="$2.50"
                        unit="x Libra Real o Volumétrica"
                        features={[
                            "Servicio de casillero y compras",
                            "2 a 3 días de Miami a tu sucursal",
                            "Salidas diarias aseguradas",
                            "Atención personalizada por WhatsApp"
                        ]}
                    />

                    {/* Silver One - STAR */}
                    <PricingTicket
                        tier="Tarifa Silver One"
                        price="$3.00"
                        unit="x Libra Real (Sin Volumétrica)"
                        recommended={true}
                        color="border-primary/50"
                        features={[
                            "Solo pagas peso real (no volumétrico)",
                            "Envío Express: 2 a 3 días garantizado",
                            "Salidas diarias prioritarias",
                            "Soporte Premium y Gestión de Aduanas"
                        ]}
                    />

                    {/* Custom */}
                    <PricingTicket
                        tier="Tarifas Personalizadas"
                        price="A medida"
                        unit="Para Estudiantes y Empresas"
                        features={[
                            "Tarifas especiales para Futura Mamá",
                            "Descuentos para Estudiantes",
                            "Planes para Emprendedores",
                            "Gestión de carga consolidada"
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

export default Pricing;
