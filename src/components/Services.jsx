import React from 'react';
import { Plane, Ship, Package, Briefcase, RefreshCw, Shield, ArrowRight } from 'lucide-react';

const Services = ({ onOpenDemoModal, onOpenModal }) => {
    const services = [
        { icon: Package, title: "Casillero Gratis", desc: "Tu dirección física en Miami sin costo de apertura ni mensualidades." },
        { icon: Plane, title: "Envíos Aéreos Express", desc: "Vuelos diarios. Recibe tus compras en Panamá en 24-48 horas." },
        { icon: Ship, title: "Carga Marítima", desc: "La mejor opción para traer artículos grandes, pesados o muebles." },
        { icon: Briefcase, title: "Consolidación de Paquetes", desc: "Juntamos varias compras en un solo envío para que ahorres dinero." },
        { icon: RefreshCw, title: "Reempaque Gratis", desc: "Protegemos mejor tus productos si la caja original es muy frágil." },
        { icon: Shield, title: "Carga Asegurada", desc: "Viaja tranquilo. Todos tus paquetes cuentan con seguro de transporte." },
    ];

    return (
        <section id="servicios" className="py-16 md:py-24 relative">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        Todo lo que necesitas para importar sin complicaciones
                    </h2>
                    <p className="text-text-muted text-lg md:text-xl">
                        Desde un casillero en Miami hasta la entrega en Panamá, controlamos todo el proceso por ti.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 max-w-7xl mx-auto">
                    {services.map((service, idx) => (
                        <div key={idx} className="glass-card p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300 border border-white/5 bg-[#0b1220]/40 hover:bg-[#0b1220]/60 hover:shadow-xl hover:shadow-primary/10">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent border border-white/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:text-white group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                            <p className="text-text-muted mb-8 leading-relaxed">{service.desc}</p>
                            <a
                                href="#detalles"
                                className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all text-sm uppercase tracking-wider"
                            >
                                Ver detalles <span className="text-lg">→</span>
                            </a>
                        </div>
                    ))}
                </div>

                {/* Soft CTA */}
                <div className="flex flex-col items-center justify-center gap-6 mt-20 pt-12 border-t border-white/5">
                    <p className="text-2xl text-white font-medium">¿Listo para empezar?</p>
                    <button
                        onClick={onOpenModal}
                        className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300"
                    >
                        Abrir casillero gratis
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Services;
