import React from 'react';
import { Plane, Ship, Package, Briefcase, RefreshCw, Shield } from 'lucide-react';

const Services = () => {
    const services = [
        { icon: Package, title: "Gestión de casilleros USA desde el sistema", desc: "Asigna direcciones y casilleros virtuales a tus clientes de forma automática." },
        { icon: Plane, title: "Control de carga aérea con seguimiento y facturación", desc: "Monitorea guías aéreas y genera facturas por peso y volumen." },
        { icon: Ship, title: "Gestión de carga marítima pesada y volumétrica", desc: "Administra contenedores, carga suelta y documentación aduanera." },
        { icon: Briefcase, title: "Consolidación inteligente desde la plataforma", desc: "Agrupa múltiples paquetes de un cliente en un solo envío optimizado." },
        { icon: RefreshCw, title: "Reempaque con control y registro", desc: "Registra servicios de reempaque y materiales directamente en la orden." },
        { icon: Shield, title: "Seguro integrado al proceso logístico", desc: "Gestiona primas, coberturas y reclamos desde el dashboard." },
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
