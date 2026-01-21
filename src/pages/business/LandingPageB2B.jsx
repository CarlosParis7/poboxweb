import React from 'react';
import { ArrowRight, CheckCircle2, XCircle, BarChart3, Users, FileText, Globe, Package, LayoutDashboard, Clock, Zap } from 'lucide-react';
import Header from '../../components/Header';
import DemoModal from '../../components/DemoModal';
import { useState } from 'react';

// Reusing Footer component structure inline or importing if it was separate, 
// but based on previous LandingPage.jsx it was inline or imported. 
// I'll create a simple footer section or reuse the main layout wrapper if possible.
// For this file, I'll include the footer content specific to B2B or generic.

const BusinessLanding = () => {
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-primary selection:text-white">
            <Header onOpenDemoModal={() => setIsDemoModalOpen(true)} isBusinessPage={true} />

            <main>
                {/* 1. HERO SECTION */}
                <section id="inicio" className="relative pt-32 pb-20 px-4 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-[#0F172A] to-transparent pointer-events-none" />
                    <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

                    <div className="container mx-auto max-w-6xl relative z-10 text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-6 tracking-wide">
                            SOLUCIÓN PARA EMPRESAS
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-400">
                            El sistema que elimina el <br className="hidden md:block" />
                            <span className="text-primary">caos operativo</span> en PO Box.
                        </h1>
                        <p className="text-xl md:text-2xl text-text-muted mb-10 max-w-3xl mx-auto leading-relaxed">
                            Centraliza paquetes, clientes y cobros en un solo sistema. Diseñado para empresas que hoy operan con Excel, WhatsApp y procesos manuales.
                        </p>

                        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-6">
                            <button
                                onClick={() => setIsDemoModalOpen(true)}
                                className="px-8 py-4 bg-primary hover:bg-primary-glow text-white rounded-full font-bold text-lg shadow-[0_0_20px_rgba(47,123,255,0.4)] transition-all transform hover:-translate-y-1"
                            >
                                Solicitar demo
                            </button>
                            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-medium text-lg border border-white/10 transition-all flex items-center gap-2">
                                Ver cómo funciona <ArrowRight size={20} />
                            </button>
                        </div>
                        <p className="text-sm text-text-muted flex items-center justify-center gap-2">
                            <CheckCircle2 size={16} className="text-green-500" />
                            Ahorra horas operativas desde la primera semana.
                        </p>
                    </div>
                </section>

                {/* 2. PROBLEMS SECTION */}
                <section className="py-20 px-4 bg-[#0B1220]/50 relative">
                    <div className="container mx-auto max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Te suena familiar?</h2>
                            <p className="text-text-muted text-lg">Los problemas que frenan el crecimiento de tu logística.</p>
                        </div>

                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { title: "Control manual con Excel", icon: FileText, color: "text-red-400" },
                                { title: "Consultas por WhatsApp", icon: Users, color: "text-orange-400" },
                                { title: "Errores de facturación", icon: XCircle, color: "text-yellow-400" },
                                { title: "Sin visibilidad real", icon: BarChart3, color: "text-gray-400" }
                            ].map((item, idx) => (
                                <div key={idx} className="glass-card p-6 rounded-2xl text-center hover:bg-white/5 transition-all">
                                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center ${item.color}`}>
                                        <item.icon size={32} />
                                    </div>
                                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 3. SOLUTION SECTION */}
                <section id="solucion" className="py-24 px-4 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

                    <div className="container mx-auto max-w-6xl relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Una plataforma diseñada para<br />operar tu empresa logística</h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { title: "Registro y Tracking", desc: "Escanea y registra paquetes con estados automáticos.", icon: Package },
                                { title: "Facturación Automática", desc: "Genera facturas y controla pagos sin errores manuales.", icon: FileText },
                                { title: "Portal de Clientes", desc: "Tus clientes ven sus paquetes y facturas online.", icon: Globe },
                                { title: "Gestión de Rentabilidad", desc: "Reportes claros de ingresos y cuentas por cobrar.", icon: BarChart3 },
                                { title: "Notificaciones Auto", desc: "Emails automáticos cuando llegan paquetes.", icon: Zap },
                                { title: "Dashboard Admin", desc: "Control total de tu operación en una sola pantalla.", icon: LayoutDashboard },
                            ].map((feature, idx) => (
                                <div key={idx} className="glass-card p-8 rounded-3xl border border-white/5 hover:border-primary/30 transition-all group">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                        <feature.icon size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                    <p className="text-text-muted">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. HOW IT WORKS */}
                <section id="como-funciona" className="py-20 px-4 bg-white/5 border-y border-white/5">
                    <div className="container mx-auto max-w-6xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Cómo funciona</h2>
                        <div className="grid md:grid-cols-4 gap-8 relative">
                            {/* Connector Line (Desktop) */}
                            <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                            {[
                                { step: "1", title: "Registras", desc: "Ingresas los paquetes al sistema rápidamente." },
                                { step: "2", title: "Calcula", desc: "El software factura peso y servicios automáticamente." },
                                { step: "3", title: "Notifica", desc: "El cliente recibe aviso y ve su portal." },
                                { step: "4", title: "Controlas", desc: "Monitoreas todo desde tu dashboard." }
                            ].map((item, idx) => (
                                <div key={idx} className="relative z-10 text-center">
                                    <div className="w-12 h-12 bg-[#020617] border-2 border-primary text-primary font-bold text-xl rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(47,123,255,0.3)]">
                                        {item.step}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-text-muted text-sm px-4">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 5. BENEFITS */}
                <section className="py-20 px-4">
                    <div className="container mx-auto max-w-5xl glass-card p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[100px] pointer-events-none" />

                        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-6">Resultados Reales</h2>
                                <p className="text-text-muted mb-8 text-lg">
                                    Deja de perder tiempo en tareas repetitivas y enfócate en crecer tu cartera de clientes.
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        "90% menos errores operativos",
                                        "Ahorra 15h semanales de gestión",
                                        "Elimina consultas repetitivas de WhatsApp",
                                        "Mayor control de caja y facturación"
                                    ].map((benefit, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-white font-medium">
                                            <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                                                <Check />
                                            </div>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-[#0B1220] p-6 rounded-2xl border border-white/5 shadow-2xl skew-y-1 transform">
                                {/* Abstract Dashboard Mock */}
                                <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                                    <div className="w-20 h-4 bg-white/10 rounded" />
                                    <div className="w-8 h-8 bg-primary rounded-full" />
                                </div>
                                <div className="space-y-3">
                                    <div className="h-20 bg-white/5 rounded-xl border border-white/5" />
                                    <div className="h-20 bg-white/5 rounded-xl border border-white/5" />
                                    <div className="h-20 bg-white/5 rounded-xl border border-white/5" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. PRICING PANAMA */}
                <section id="precios" className="py-24 px-4">
                    <div className="container mx-auto max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planes pensados para Panamá</h2>
                            <p className="text-text-muted">Precios en USD. Sin contratos forzosos.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Starter */}
                            <div className="glass-card p-8 rounded-3xl border border-white/5 hover:-translate-y-2 transition-transform">
                                <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                                <div className="text-4xl font-bold text-white mb-6">$29<span className="text-lg text-text-muted font-normal">/mes</span></div>
                                <ul className="space-y-4 mb-8 text-text-muted text-sm">
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Hasta 100 clientes</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Tracking básico</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> 1 Usuario admin</li>
                                </ul>
                                <button onClick={() => setIsDemoModalOpen(true)} className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-colors">Solicitar demo</button>
                            </div>

                            {/* Pro - Recommended */}
                            <div className="glass-card p-8 rounded-3xl border border-primary/50 bg-primary/5 relative hover:-translate-y-2 transition-transform transform scale-105 z-10">
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full tracking-wide">
                                    MÁS RECOMENDADO
                                </span>
                                <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                                <div className="text-4xl font-bold text-white mb-6">$69<span className="text-lg text-text-muted font-normal">/mes</span></div>
                                <ul className="space-y-4 mb-8 text-white text-sm">
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Clientes ilimitados</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Portal de Clientes **</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Facturación Auto</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> 3 Usuarios admin</li>
                                </ul>
                                <button onClick={() => setIsDemoModalOpen(true)} className="w-full py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-lg transition-all">Solicitar demo</button>
                            </div>

                            {/* Business */}
                            <div className="glass-card p-8 rounded-3xl border border-white/5 hover:-translate-y-2 transition-transform">
                                <h3 className="text-xl font-bold text-white mb-2">Business</h3>
                                <div className="text-4xl font-bold text-white mb-6">$129<span className="text-lg text-text-muted font-normal">/mes</span></div>
                                <ul className="space-y-4 mb-8 text-text-muted text-sm">
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Todo lo de Pro</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> API Access</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Soporte Prioritario</li>
                                    <li className="flex gap-2"><Check size={16} className="text-primary" /> Usuarios ilimitados</li>
                                </ul>
                                <button onClick={() => setIsDemoModalOpen(true)} className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-colors">Solicitar demo</button>
                            </div>
                        </div>
                        <div className="text-center mt-8 text-text-muted text-sm">
                            Setup inicial desde $49 · Entrenamiento incluido
                        </div>
                    </div>
                </section>

                {/* 7. FINAL CTA */}
                <section className="py-24 px-4 text-center relative overflow-hidden">
                    <div className="rounded-[3rem] bg-gradient-to-b from-primary/20 to-transparent p-1 md:p-20 max-w-5xl mx-auto glass-card border-none">
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">¿Listo para ordenar tu<br />operación logística?</h2>
                            <button
                                onClick={() => setIsDemoModalOpen(true)}
                                className="px-12 py-5 bg-primary hover:bg-primary-glow text-white rounded-full font-bold text-xl shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all hover:scale-105"
                            >
                                Solicitar demo
                            </button>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="w-full py-12 border-t border-white/10 bg-[#0B1220]/80">
                    <div className="container mx-auto px-4 text-center">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <span className="text-xl font-bold text-white">BoxExpress</span>
                            <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-text-muted">BUSINESS</span>
                        </div>
                        <p className="text-text-muted">© 2026 BoxExpress. Soluciones para logística moderna.</p>
                    </div>
                </footer>
            </main>

            <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
        </div>
    );
};

// Simple Check Icon for benefits
const Check = ({ size = 20, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

export default BusinessLanding;
