import React from 'react';
import { ArrowRight } from 'lucide-react';

const CallToAction = ({ onOpenDemoModal }) => {
    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    Lleva tu logística al siguiente nivel.
                </h2>
                <p className="text-xl text-text-muted mb-8 max-w-2xl mx-auto">
                    Centraliza tu operación, reduce errores y deleita a tus clientes con BoxExpress.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={onOpenDemoModal}
                        className="bg-primary hover:bg-primary-glow text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-[0_0_30px_rgba(47,123,255,0.4)] hover:shadow-[0_0_50px_rgba(47,123,255,0.6)] hover:-translate-y-1 flex items-center gap-2"
                    >
                        Solicitar demo ahora
                        <ArrowRight className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
