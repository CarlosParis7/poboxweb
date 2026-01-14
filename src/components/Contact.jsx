import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState('idle'); // idle, sending, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('sending');
        // Simulate send
        setTimeout(() => {
            setFormState('success');
            // Reset after 3s
            setTimeout(() => setFormState('idle'), 3000);
        }, 1500);
    };

    return (
        <section id="contacto" className="py-20">
            <div className="glass rounded-[40px] p-8 md:p-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

                <div className="grid md:grid-cols-2 gap-12 relative z-10">
                    <div>
                        <span className="text-primary font-bold tracking-widest uppercase text-sm">Hablemos</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mt-2 mb-6">Contáctanos</h2>
                        <p className="text-text-muted text-lg mb-8">
                            ¿Tienes dudas o necesitas una cotización especial? Nuestro equipo está listo para ayudarte en cualquier momento.
                        </p>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-white font-bold">Oficina Central</h4>
                                <p className="text-text-muted">Av. Principal 123, Ciudad Futura.</p>
                            </div>
                            <div>
                                <h4 className="text-white font-bold">Email</h4>
                                <p className="text-text-muted">soporte@boxexpress.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-3xl bg-surface/50">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm text-text-muted">Nombre</label>
                                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors" placeholder="Tu nombre" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-text-muted">Email</label>
                                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors" placeholder="tucorreo@ejemplo.com" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-text-muted">Mensaje</label>
                                <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors" placeholder="¿En qué podemos ayudarte?"></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={formState !== 'idle'}
                                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${formState === 'success'
                                        ? 'bg-green-500 text-white'
                                        : 'bg-primary hover:bg-primary-glow text-white'
                                    }`}
                            >
                                {formState === 'idle' && (
                                    <>
                                        Enviar Mensaje <Send size={18} />
                                    </>
                                )}
                                {formState === 'sending' && 'Enviando...'}
                                {formState === 'success' && (
                                    <>
                                        ¡Enviado! <CheckCircle2 size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
