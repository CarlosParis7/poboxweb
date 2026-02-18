import React from 'react';
import { UserPlus, ShoppingCart, Home, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HowItWorks = ({ onOpenModal }) => {
    const steps = [
        {
            icon: UserPlus,
            title: "1. Abre tu casillero gratis",
            desc: "Obtén tu dirección física en Miami al instante sin costo alguno."
        },
        {
            icon: ShoppingCart,
            title: "2. Compra donde quieras",
            desc: "Usa tu nueva dirección para comprar en tus tiendas favoritas de USA, China y el mundo."
        },
        {
            icon: Home,
            title: "3. Recibe en Panamá",
            desc: "Nos encargamos de la logística y aduanas. Recibe en tus manos o retira en sucursal."
        }
    ];

    return (
        <section className="py-12 md:py-24 relative">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-10 md:mb-16 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6">
                        Compra en el extranjero en 3 pasos
                    </h2>
                    <p className="text-text-muted text-lg">
                        Es más fácil de lo que imaginas. Empieza hoy mismo.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative group">
                            {/* Connector Line (Desktop only, not for last item) */}
                            {idx !== steps.length - 1 && (
                                <div className="hidden md:block absolute top-12 left-1/2 w-full h-[2px] bg-gradient-to-r from-primary/50 to-transparent -z-10" />
                            )}

                            <div className="flex flex-col items-center text-center p-6 rounded-3xl border border-white/5 bg-[#0b1220]/50 backdrop-blur-sm hover:bg-white/5 hover:border-primary/30 transition-all duration-300 h-full">
                                <div className="w-20 h-20 md:w-24 md:h-24 mb-5 md:mb-6 rounded-full bg-gradient-to-br from-primary/20 to-transparent border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300">
                                    <step.icon size={32} className="md:w-10 md:h-10 text-primary group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2 md:mb-3">{step.title}</h3>
                                <p className="text-text-muted text-sm md:text-base leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 md:mt-16 flex justify-center gap-4 flex-wrap">
                    <button
                        onClick={onOpenModal}
                        className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300 flex items-center gap-2"
                    >
                        Abrir casillero gratis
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
