import React from 'react';
import { ArrowRight, Box, ShieldCheck, Zap, Globe, Clock } from 'lucide-react';
import FloatingBoxes from './FloatingBoxes';

const Hero = ({ onOpenModal, onOpenDemoModal }) => {
    const benefits = [
        { icon: Zap, title: "Rapidez", text: "Envíos expresos sin esperas." },
        { icon: ShieldCheck, title: "Seguro", text: "Tus paquetes protegidos al 100%." },
        { icon: Globe, title: "Global", text: "Compras en USA, China y Europa." },
        { icon: Clock, title: "24/7", text: "Rastreo en tiempo real siempre." },
    ];

    return (
        <section id="inicio" className="relative min-h-screen flex flex-col justify-center pt-24 pb-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full mb-20">
                {/* Left Column: Content */}
                <div className="flex flex-col items-start gap-6 relative z-10 order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase animate-fade-in-up">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Servicio Activo
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-2">
                        El sistema que <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white drop-shadow-lg">
                            centraliza
                        </span> <br />
                        paquetes, clientes y cobros.
                    </h1>

                    <p className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed">
                        Diseñado para empresas de PO Box y logística que quieren reducir errores, automatizar la facturación y dar rastreo profesional a sus clientes.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
                        <button
                            onClick={onOpenDemoModal}
                            className="bg-primary hover:bg-primary-glow text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-[0_0_30px_rgba(47,123,255,0.4)] hover:shadow-[0_0_40px_rgba(47,123,255,0.6)] hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                            Solicitar demo
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <a href="#servicios" className="px-8 py-4 rounded-full text-white font-semibold border border-white/20 hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                            <Box className="w-5 h-5" />
                            Ver funciones de la plataforma
                        </a>
                    </div>
                    <button
                        onClick={onOpenModal}
                        className="mt-6 text-sm text-text-muted hover:text-white transition-colors underline decoration-primary/50 hover:decoration-primary"
                    >
                        ¿Eres cliente final? Abrir casillero gratis
                    </button>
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
