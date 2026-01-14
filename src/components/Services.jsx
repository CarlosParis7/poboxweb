import React from 'react';
import { Plane, Ship, Package, Briefcase, RefreshCw, Shield } from 'lucide-react';

const Services = () => {
    const services = [
        { icon: Package, title: "Casillero USA", desc: "Dirección física en Miami para tus compras online." },
        { icon: Plane, title: "Carga Aérea", desc: "Envíos rápidos de 3 a 5 días hábiles." },
        { icon: Ship, title: "Carga Marítima", desc: "Ideal para cargas pesadas o voluminosas." },
        { icon: Briefcase, title: "Consolidación", desc: "Junta varios paquetes en un solo envío y ahorra." },
        { icon: RefreshCw, title: "Reempaque", desc: "Protección extra para artículos frágiles." },
        { icon: Shield, title: "Seguro de Carga", desc: "Cobertura contra pérdida o daño total." },
    ];

    return (
        <section id="servicios" className="py-20">
            <div className="text-center mb-16 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Nuestros Servicios</h2>
                <p className="text-text-muted text-lg">
                    Soluciones integrales adaptadas a tus necesidades de importación.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, idx) => (
                    <div key={idx} className="glass-card p-8 rounded-3xl group hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:text-white group-hover:bg-primary transition-colors">
                            <service.icon size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                        <p className="text-text-muted mb-6">{service.desc}</p>
                        <a
                            href="#contacto"
                            className="text-primary font-semibold flex items-center gap-2 group-hover:text-white transition-colors"
                        >
                            Más info <span className="text-xl">→</span>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
