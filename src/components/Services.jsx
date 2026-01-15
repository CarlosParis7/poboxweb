import React from 'react';
import { Plane, Ship, Package, Briefcase, RefreshCw, Shield, ArrowRight } from 'lucide-react';

const Services = ({ onOpenDemoModal }) => {
    const services = [
        { icon: Package, title: "Gestión de casilleros dentro del sistema", desc: "Asigna direcciones y casilleros virtuales a tus clientes de forma automática." },
        { icon: Plane, title: "Control de envíos aéreos con seguimiento y facturación integrada", desc: "Monitorea guías aéreas y genera facturas por peso y volumen." },
        { icon: Ship, title: "Módulo de asignación de carga marítima", desc: "Administra contenedores, carga suelta y documentación aduanera desde un solo panel." },
        { icon: Briefcase, title: "Sistema de consolidación inteligente", desc: "Agrupa múltiples paquetes de un cliente en un solo envío optimizado con un click." },
        { icon: RefreshCw, title: "Registro digital de reempaques", desc: "Control de inventario de materiales y servicios de reempaque en cada orden." },
        { icon: Shield, title: "Panel de gestión de seguros", desc: "Administra primas, coberturas y reportes de siniestros centralizados." },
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

            <div className="mt-16 text-center">
                <button
                    onClick={onOpenDemoModal}
                    className="bg-primary hover:bg-primary-glow text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-[0_0_30px_rgba(47,123,255,0.4)] hover:shadow-[0_0_40px_rgba(47,123,255,0.6)] hover:-translate-y-1 inline-flex items-center gap-2"
                >
                    Solicitar demo
                    <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </section>
    );
};

export default Services;
