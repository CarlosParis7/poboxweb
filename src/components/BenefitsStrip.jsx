import React from 'react';
import { ShieldCheck, Zap, MapPin, Smartphone } from 'lucide-react';

const BenefitsStrip = () => {
    const benefits = [
        { icon: MapPin, title: "Casillero Gratis", text: "Tu dirección en Miami lista para usar." },
        { icon: Zap, title: "Entrega Rápida", text: "Vuelos diarios desde USA a Panamá." },
        { icon: Smartphone, title: "Rastreo Total", text: "Notificaciones de cada paso de tu paquete." },
        { icon: ShieldCheck, title: "Compras Seguras", text: "Tus paquetes protegidos al 100%." },
    ];

    return (
        <section className="py-12 border-b border-white/5 bg-[#0b1220]/50 relative z-20">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-white/5 transition-colors group">
                            <div className="p-3 bg-primary/10 rounded-full text-primary mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                                <benefit.icon size={24} />
                            </div>
                            <h3 className="text-white font-bold mb-1">{benefit.title}</h3>
                            <p className="text-sm text-text-muted">{benefit.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BenefitsStrip;
