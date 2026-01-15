import React from 'react';
import { Users, Truck, Award } from 'lucide-react';

const About = () => {
    const metrics = [
        { value: "10+", label: "Años de experiencia" },
        { value: "50k+", label: "Paquetes entregados" },
        { value: "15", label: "Países cubiertos" }
    ];

    const reasons = [
        { icon: Users, title: "Atención Personalizada", desc: "No eres un número de tracking más. Te conocemos." },
        { icon: Truck, title: "Logística Propia", desc: "Controlamos toda la cadena para asegurar tu entrega." },
        { icon: Award, title: "Garantía Total", desc: "Si tu paquete no llega, te devolvemos el valor + envío." }
    ];

    return (
        <section id="servicios" className="py-20 relative">
            <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
                <div className="md:w-1/2">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Más que un casillero, <br />
                        <span className="text-primary">somos tu socio logístico.</span>
                    </h2>
                    <p className="text-text-muted text-lg leading-relaxed mb-6">
                        Nacimos con la misión de eliminar las fronteras para tus compras. BoxExpress combina tecnología de vanguardia con un equipo humano obsesionado por la eficiencia.
                    </p>
                    <p className="text-text-muted text-lg leading-relaxed">
                        Ya sea que importes tecnología para tu empresa o compres regalos para tu familia, tratamos cada paquete como si fuera nuestro.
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
