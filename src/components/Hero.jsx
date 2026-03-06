import React, { Suspense, lazy } from 'react';
import { ArrowRight, Box, ShieldCheck, Zap, Globe, Clock, MapPin, Smartphone } from 'lucide-react';

// Lazy load Spline for performance
const Spline = lazy(() => import('@splinetool/react-spline'));

const Hero = ({ onOpenModal }) => {
    const benefits = [
        { icon: MapPin, title: "Casillero Gratis", text: "Tu dirección en Miami lista para usar." },
        { icon: Zap, title: "Entrega Rápida", text: "Vuelos diarios desde USA a Panamá." },
        { icon: Smartphone, title: "Rastreo Total", text: "Notificaciones de cada paso de tu paquete." },
        { icon: ShieldCheck, title: "Compras Seguras", text: "Tus paquetes protegidos al 100%." },
    ];

    return (
        <section id="inicio" className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col justify-center pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden">

            {/* Background Gradients - Reduced intensity even further */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/2 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-blue-600/2 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 md:px-4 max-w-7xl relative z-10">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                    {/* Left Column: Content */}
                    <div className="flex flex-col items-start gap-6 md:gap-8 order-2 lg:order-1">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white mb-2 max-w-3xl lg:max-w-4xl">
                            Compra en el mundo, <br className="hidden sm:block" />
                            <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-300 drop-shadow-lg mt-1 sm:mt-0">
                                recibe en Panamá.
                            </span>
                        </h1>

                        <p className="text-beta md:text-xl text-gray-400 leading-relaxed max-w-xl">
                            Abre tu <strong>casillero internacional gratis</strong> y trae tus compras de Amazon, Shein, AliExpress y todas tus tiendas favoritas sin complicaciones.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2 relative z-20">
                            <button
                                onClick={onOpenModal}
                                className="bg-[#2F7BFF] hover:bg-blue-600 text-white px-8 py-3.5 md:py-4 rounded-full text-base font-bold transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-1 flex items-center justify-center gap-2 w-full sm:w-auto"
                            >
                                Abrir casillero gratis
                                <ArrowRight className="w-5 h-5" />
                            </button>
                            <a
                                href="#como-funciona"
                                className="group text-gray-400 hover:text-secondary font-medium transition-all px-6 py-3.5 md:py-4 flex items-center justify-center relative bg-white/5 sm:bg-transparent rounded-full sm:rounded-none"
                            >
                                ¿Cómo funciona?
                                <span className="absolute bottom-3 left-6 right-6 h-[1px] bg-secondary/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left hidden sm:block"></span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Visual */}
                    <div className="relative order-1 lg:order-2 h-[450px] md:h-[550px] lg:h-[700px] flex items-center justify-center lg:justify-end w-full overflow-visible">
                        {/* Crop out the bottom 70px where the Spline watermark sits */}
                        <div
                            className="absolute inset-0 w-[150%] h-[150%] left-[-25%] top-[-25%] pointer-events-none"
                            style={{ clipPath: 'inset(0px 0px 70px 0px)' }}
                        >
                            <Suspense fallback={
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin"></div>
                                </div>
                            }>
                                <Spline scene="https://prod.spline.design/5bPPYDp8gN0hCW04/scene.splinecode" />
                            </Suspense>
                        </div>
                    </div>
                </div>

                {/* Benefits Row */}
                <div className="mt-8 md:mt-10 border-t border-white/5 pt-8">
                    <p className="text-center text-xs md:text-sm font-medium text-secondary/80 mb-6 md:mb-8 uppercase tracking-wider">
                        Todo lo que necesitas para traer tus compras sin estrés
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center group p-2 md:p-0">
                                <div className="p-3 bg-white/5 rounded-xl text-primary mb-3 md:mb-4 group-hover:bg-primary/10 group-hover:text-secondary transition-colors">
                                    <benefit.icon size={20} className="md:w-6 md:h-6" />
                                </div>
                                <h3 className="text-white font-semibold mb-1 text-sm md:text-base">{benefit.title}</h3>
                                <p className="text-xs md:text-sm text-text-muted leading-relaxed group-hover:text-gray-300 transition-colors hidden sm:block">{benefit.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
