import React from 'react';
import { ArrowRight, Box, ShieldCheck, Zap, Globe, Clock, MapPin, Smartphone } from 'lucide-react';
import FloatingBoxes from './FloatingBoxes';

const Hero = ({ onOpenModal }) => {
    const benefits = [
        { icon: MapPin, title: "Direcciones", text: "Casilleros internacionales." },
        { icon: Zap, title: "Rapidez", text: "Envíos rápidos a Panamá." },
        { icon: Smartphone, title: "Rastreo", text: "Control total desde tu celular." },
        { icon: ShieldCheck, title: "Seguro", text: "Paquetes protegidos 100%." },
    ];

    return (
        <section id="inicio" className="relative min-h-screen flex flex-col justify-center pt-24 pb-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full mb-20">
                {/* Left Column: Content */}
                <div className="flex flex-col items-start gap-6 relative z-10 order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase animate-fade-in-up">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Compras Online
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-2">
                        Compra en el extranjero y <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white drop-shadow-lg">
                            recibe en Panamá
                        </span> <br />
                        sin complicaciones.
                    </h1>

                    <div className="space-y-4 max-w-xl">
                        <p className="text-lg md:text-xl text-text-muted leading-relaxed">
                            Te damos direcciones internacionales para que compres online y recibas tus paquetes de forma rápida y segura en Panamá.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
                        <button
                            onClick={onOpenModal}
                            className="bg-primary hover:bg-primary-glow text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-[0_0_30px_rgba(47,123,255,0.4)] hover:shadow-[0_0_40px_rgba(47,123,255,0.6)] hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                            Abrir casillero gratis
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Right Column: Visual */}
                <div className="relative flex justify-center lg:justify-end order-1 lg:order-2 h-[400px] lg:h-[600px] items-center pointer-events-none">
                    <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full" />
                    <FloatingBoxes />
                </div>
            </div>

            {/* Benefits Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {benefits.map((benefit, idx) => (
                    <div key={idx} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white/5 transition-colors">
                        <div className="p-3 bg-primary/10 rounded-full text-primary mb-3">
                            <benefit.icon size={24} />
                        </div>
                        <h3 className="text-white font-bold mb-1">{benefit.title}</h3>
                        <p className="text-sm text-text-muted">{benefit.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Hero;
