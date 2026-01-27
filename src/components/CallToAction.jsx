import React from 'react';
import { ArrowRight, MessageCircle, MapPin, ShieldCheck, UserCheck } from 'lucide-react';

const CallToAction = ({ onOpenModal }) => {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <div className="max-w-4xl mx-auto mb-12">
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Empieza hoy. <br />
                        <span className="text-primary">Nosotros nos encargamos del resto.</span>
                    </h2>
                    <p className="text-xl text-text-muted mb-8 max-w-2xl mx-auto leading-relaxed">
                        Abre tu casillero gratis y compra en miles de tiendas internacionales con total seguridad.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
                    <button
                        onClick={onOpenModal}
                        className="group relative bg-primary hover:bg-primary-glow text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-[0_0_30px_rgba(47,123,255,0.4)] hover:shadow-[0_0_50px_rgba(47,123,255,0.6)] hover:-translate-y-1 flex flex-col items-center"
                    >
                        <span className="flex items-center gap-2">
                            Abrir casillero gratis
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <span className="text-xs font-normal opacity-90 mt-1">
                            Sin mensualidades • Registro en 1 minuto
                        </span>
                    </button>

                    <a
                        href="https://wa.me/5070000000" // Replace with actual number
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-3 text-white/90 hover:text-[#25D366] transition-all relative px-8 py-5 rounded-full bg-white/5 hover:bg-[#25D366]/10 border border-white/10 hover:border-[#25D366]/50"
                    >
                        <img
                            src="/brands/WhatsApp.svg.webp"
                            alt="WhatsApp"
                            className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                        <span className="font-medium">¿Tienes dudas? Escríbenos por WhatsApp</span>
                    </a>
                </div>

                {/* Trust Elements */}
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-12">
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary">
                            <UserCheck size={24} />
                        </div>
                        <h4 className="text-white font-bold">Soporte Personalizado</h4>
                        <p className="text-sm text-text-muted">Te ayudamos en cada paso</p>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary">
                            <MapPin size={24} />
                        </div>
                        <h4 className="text-white font-bold">Equipo en Panamá</h4>
                        <p className="text-sm text-text-muted">Sucursales cerca de ti</p>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary">
                            <ShieldCheck size={24} />
                        </div>
                        <h4 className="text-white font-bold">Control Total</h4>
                        <p className="text-sm text-text-muted">Rastreo 24/7 de tus paquetes</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
