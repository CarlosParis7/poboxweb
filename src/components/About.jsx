import React from 'react';
import { Users, Truck, Award } from 'lucide-react';

const About = () => {
    const metrics = [
        { value: "Gratis", label: "Tu Casillero" },
        { value: "Rápido", label: "Vuelos Diarios" },
        { value: "Seguro", label: "Rastreo Total" }
    ];

    const reasons = [
        { icon: Users, title: "Soporte Real", desc: "Te ayudamos con tus compras y dudas por WhatsApp." },
        { icon: Truck, title: "Entrega Directa", desc: "De Miami a tus manos en tiempo récord." },
        { icon: Award, title: "Tus Compras Seguras", desc: "Cuidamos tus paquetes como si fueran nuestros." }
    ];

    return (
        <section id="servicios" className="py-20 relative">
            <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
                <div className="md:w-1/2">
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                        Comprar en USA <br />
                        <span className="text-primary">nunca fue tan fácil.</span>
                    </h2>
                    <p className="text-text-muted text-lg leading-relaxed mb-6">
                        Olvídate de los trámites complicados. Te damos tu propia dirección física en Miami para que compres en Amazon, Shein y todas tus tiendas favoritas.
                    </p>
                    <p className="text-text-muted text-lg leading-relaxed">
                        Nosotros recibimos tus paquetes y los traemos a Panamá de forma rápida y segura. Sin contratos, sin costos ocultos, solo pagas por lo que traes.
                    </p>
                </div>

                {/* Metrics */}
                <div className="md:w-1/2 grid grid-cols-2 gap-4">
                    {metrics.map((m, i) => (
                        <div key={i} className={`glass p-6 rounded-2xl flex flex-col justify-center items-center text-center ${i === 2 ? 'col-span-2 sm:col-span-1' : ''}`}>
                            <span className="text-4xl font-bold text-white mb-1">{m.value}</span>
                            <span className="text-sm text-primary uppercase tracking-wider font-semibold">{m.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Trust Reasons */}
            <div className="grid md:grid-cols-3 gap-6">
                {reasons.map((r, idx) => (
                    <div key={idx} className="bg-surface/30 border border-white/5 p-8 rounded-3xl hover:border-primary/30 transition-all group">
                        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                            <r.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{r.title}</h3>
                        <p className="text-text-muted">{r.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default About;
