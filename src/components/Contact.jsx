import React, { useState } from 'react';
import { Send, CheckCircle2, ArrowRight } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState('idle'); // idle, sending, success
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('sending');
        // Simulate send
        setTimeout(() => {
            setFormState('success');
            setFormData({ name: '', email: '', message: '' }); // Clear form
            // Reset after 3s
            setTimeout(() => setFormState('idle'), 3000);
        }, 1500);
    };

    return (
        <section id="contacto" className="py-16 md:py-24 relative">
            <div className="container mx-auto px-4">
                <div className="glass rounded-[40px] p-6 md:p-16 relative overflow-hidden max-w-6xl mx-auto">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

                    <div className="grid md:grid-cols-2 gap-16 relative z-10">
                        <div>
                            <span className="text-primary font-bold tracking-widest uppercase text-sm">Contáctanos</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mt-2 mb-6 leading-tight">
                                Estamos para ayudarte
                            </h2>
                            <p className="text-text-muted text-lg mb-10 leading-relaxed">
                                Escríbenos si necesitas ayuda con tu envío o una cotización especial.
                                <br className="hidden md:block" />
                                Te respondemos lo antes posible.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg">Soporte Humano</h4>
                                        <p className="text-text-muted">Nada de bots. Habla con expertos en logística.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg">Escríbenos</h4>
                                        <p className="text-text-muted">soporte@boxexpress.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg">Ubicación</h4>
                                        <p className="text-text-muted">Panamá</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-8 rounded-3xl bg-surface/50 border border-white/5">
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80">Nombre</label>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:bg-white/5 focus:outline-none transition-all placeholder:text-white/20"
                                        placeholder="Ej. Juan Pérez"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80">Email</label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:bg-white/5 focus:outline-none transition-all placeholder:text-white/20"
                                        placeholder="tucorreo@ejemplo.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80">Mensaje</label>
                                    <textarea
                                        required
                                        rows={4}
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:bg-white/5 focus:outline-none transition-all placeholder:text-white/20 resize-none"
                                        placeholder="Cuéntanos cómo podemos ayudarte..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={formState !== 'idle'}
                                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${formState === 'success'
                                        ? 'bg-green-500 text-white shadow-green-500/20'
                                        : 'bg-primary hover:bg-primary-glow text-white shadow-primary/20 hover:scale-[1.02]'
                                        }`}
                                >
                                    {formState === 'idle' && (
                                        <>
                                            Hablar con un asesor <ArrowRight size={18} />
                                        </>
                                    )}
                                    {formState === 'sending' && 'Enviando...'}
                                    {formState === 'success' && (
                                        <>
                                            ¡Enviado! <CheckCircle2 size={18} />
                                        </>
                                    )}
                                </button>
                                <p className="text-center text-xs text-white/40 mt-3">
                                    Respondemos en menos de 24 horas hábiles.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
