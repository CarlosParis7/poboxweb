import React from 'react';
import { Package, Calculator, TrendingUp, Users, Bell, Shield, ArrowRight } from 'lucide-react';

const PlatformFeatures = ({ onOpenDemoModal }) => {
    const features = [
        {
            icon: Package,
            title: "Registro de paquetes",
            text: "Control total de paquetes con tracking, estados y evidencia."
        },
        {
            icon: Calculator,
            title: "Facturación automática",
            text: "Cálculo por peso, volumen, servicios y recargos sin errores."
        },
        {
            icon: TrendingUp,
            title: "Reportes financieros",
            text: "Ingresos, clientes rentables y cuentas pendientes en tiempo real."
        },
        {
            icon: Users,
            title: "Portal del cliente",
            text: "Tus clientes rastrean y pagan sin llamadas ni WhatsApp."
        },
        {
            icon: Bell,
            title: "Notificaciones automáticas",
            text: "Avisos por email o WhatsApp en cada etapa del envío."
        },
        {
            icon: Shield,
            title: "Control de usuarios",
            text: "Roles para operadores, administración y contabilidad."
        }
    ];

    return (
        <section id="plataforma" className="relative py-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        Una plataforma diseñada para operar tu <span className="text-primary">empresa logística</span>
                    </h2>
                    <p className="text-lg text-text-muted">
                        Todo lo que necesitas para controlar paquetes, clientes y facturación desde un solo sistema.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <div key={idx} className="glass-card p-8 rounded-2xl hover:bg-white/5 transition-all hover:scale-[1.02] group">
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-text-muted leading-relaxed">
                                {feature.text}
                            </p>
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
            </div>
        </section>
    );
};

export default PlatformFeatures;
