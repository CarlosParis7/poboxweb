import React from 'react';
import { ArrowRight, CheckCircle2, XCircle, BarChart3, Users, FileText, Globe, Package, LayoutDashboard, Clock, Zap, Check, Palette, Settings } from 'lucide-react';
import Header from '../../components/Header';
import DemoModal from '../../components/DemoModal';
import BookingModal from '../../components/BookingModal';
import { useState, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

// Reusing Footer component structure inline or importing if it was separate, 
// but based on previous LandingPage.jsx it was inline or imported. 
// I'll create a simple footer section or reuse the main layout wrapper if possible.
// For this file, I'll include the footer content specific to B2B or generic.

const BusinessLanding = () => {
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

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
                            PARA EMPRESAS DE LOGÍSTICA, COURIER Y PO BOX
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-400">
                            Control, Automatización y Escala. <br className="hidden md:block" />
                            <span className="text-primary">Elimina el caos del Excel</span> y los errores manuales.
                        </h1>
                        <p className="text-xl md:text-2xl text-text-muted mb-10 max-w-3xl mx-auto leading-relaxed">
                            Centraliza recepción, facturación y clientes en una sola plataforma. Opera tu negocio logístico sin interrupciones.
                        </p>


                        <p className="text-sm text-text-muted flex items-center justify-center gap-2">
                            <CheckCircle2 size={16} className="text-green-500" />
                            Potenciando operaciones logísticas modernas que buscan crecer sin límites.
                        </p>
                    </div>
                </section>



                {/* 3. SOLUTION SECTION */}
                <section id="soluciones" className="py-24 px-4 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

                    <div className="container mx-auto max-w-6xl relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Una plataforma diseñada para<br />operar tu empresa logística</h2>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { title: "Bye, Paquetes Perdidos", desc: "Escaneo y clasificación blindada. Cero pérdidas, cero reclamos.", icon: Package },
                                { title: "Recupera cada Centavo", desc: "El sistema pesa, mide y cobra. Elimina el 'ojo de buen cubero' en tu caja.", icon: FileText },
                                { title: "Menos WhatsApp, Más Ventas", desc: "Tus clientes rastrean y pagan online. Reduce el soporte un 80%.", icon: Globe },
                                { title: "El Control en tu Mano", desc: "Métricas de rentabilidad en tiempo real. Deja de manejar tu negocio a ciegas.", icon: BarChart3 },
                            ].map((feature, idx) => (
                                <div key={idx} className="glass-card p-6 rounded-3xl border border-white/5 hover:border-primary/30 transition-all group hover:-translate-y-1">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <feature.icon size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                    <p className="text-text-muted text-sm">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. HOW IT WORKS */}
                <section id="plataforma" className="py-20 px-4 bg-white/5 border-y border-white/5">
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

                {/* 5. CUSTOMIZATION SECTION */}
                <section className="py-32 px-4 bg-[#050B14] relative overflow-hidden border-y border-white/[0.05]">
                    {/* Background Effects */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 mix-blend-soft-light pointer-events-none"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.02] [mask-image:linear-gradient(to_bottom,transparent,black,transparent)] pointer-events-none" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 hover:bg-primary/30 blur-[120px] rounded-full opacity-20 pointer-events-none transition-all duration-700"></div>

                    <div className="container mx-auto max-w-5xl relative z-10 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 hover:bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-8 transition-colors backdrop-blur-sm"
                        >
                            <Palette size={10} /> Marca Blanca
                        </motion.div>

                        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-white tracking-tight leading-[1.1]">
                            No es nuestro software, <br className="hidden md:block" />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-200 to-indigo-300">es el tuyo.</span>
                        </h2>

                        <p className="text-lg md:text-xl text-gray-400/90 mb-20 max-w-2xl mx-auto leading-relaxed font-light">
                            Tu marca es tu activo más valioso. Por eso, BoxExpress desaparece visualmente para que <span className="text-gray-200 font-medium border-b border-primary/30">tu identidad sea la protagonista</span>.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                            {[
                                {
                                    icon: Palette,
                                    title: "Identidad Visual",
                                    desc: "Sube tu logo, define tu paleta de colores corporativos y personaliza el login.",
                                    color: "text-purple-400",
                                    bg: "bg-purple-500/10",
                                    border: "border-purple-500/20"
                                },
                                {
                                    icon: Globe,
                                    title: "Dominio Propio",
                                    desc: "Tus clientes acceden a <code class='text-xs bg-white/10 px-1 py-0.5 rounded text-white font-mono'>app.tuempresa.com</code>. Confianza y profesionalismo total.",
                                    color: "text-blue-400",
                                    bg: "bg-blue-500/10",
                                    border: "border-blue-500/20"
                                },
                                {
                                    icon: Settings,
                                    title: "Reglas de Negocio",
                                    desc: "Configura tus propias tarifas, estados de tracking y plantillas de correo automático.",
                                    color: "text-emerald-400",
                                    bg: "bg-emerald-500/10",
                                    border: "border-emerald-500/20"
                                }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="p-8 rounded-3xl bg-white/[0.02] backdrop-blur-sm border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)] flex flex-col items-center md:items-start text-center md:text-left relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center ${item.color} mb-6 border border-transparent group-hover:${item.border} transition-all duration-300 shadow-inner group-hover:scale-110`}>
                                        <item.icon size={22} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-3 tracking-wide">{item.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed font-light" dangerouslySetInnerHTML={{ __html: item.desc }}></p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 6. RESULTADOS REALES (Improved) */}
                <section id="beneficios" className="py-24 px-4 bg-[#020617] relative overflow-hidden">
                    {/* Background Elements */}
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

                    <div className="container mx-auto max-w-6xl relative z-10">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">

                            {/* Left Column: Content */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6 tracking-wider uppercase">
                                    <Zap size={14} /> Resultados Comprobados
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Resultados que se ven en <span className="text-primary">tu balance</span>
                                </h2>
                                <p className="text-lg text-text-muted mb-10 leading-relaxed">
                                    Deja de perder tiempo en hojas de cálculo y WhatsApp. Automatiza tu operación y enfócate en crecer.
                                </p>

                                {/* Metrics Row */}
                                <div className="flex gap-12 mb-10 border-l-4 border-primary/20 pl-6">
                                    <div>
                                        <div className="text-5xl font-bold text-white mb-1 flex items-baseline">
                                            <CountUp end={90} suffix="%" duration={2.5} />
                                        </div>
                                        <p className="text-sm text-text-muted font-medium uppercase tracking-wide">Menos errores</p>
                                    </div>
                                    <div>
                                        <div className="text-5xl font-bold text-white mb-1 flex items-baseline">
                                            <CountUp end={15} suffix="h" duration={2} />
                                        </div>
                                        <p className="text-sm text-text-muted font-medium uppercase tracking-wide">Ahorro semanal</p>
                                    </div>
                                </div>

                                {/* Benefits List */}
                                <ul className="space-y-4 mb-10">
                                    {[
                                        "Implementación guiada paso a paso",
                                        "Datos seguros y respaldados",
                                        "Control total de caja y facturación"
                                    ].map((item, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.2 + (idx * 0.1) }}
                                            className="flex items-center gap-3 text-white font-medium"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
                                                <CheckCircle2 size={16} />
                                            </div>
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* CTAs */}
                                <div className="flex flex-col sm:flex-row gap-4 items-start">

                                    <button
                                        onClick={() => setIsBookingModalOpen(true)}
                                        className="px-8 py-3.5 bg-transparent border border-white/10 hover:bg-white/5 text-white rounded-xl font-medium text-lg transition-all flex items-center gap-2 group"
                                    >
                                        Agendar una llamada <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>

                            {/* Right Column: Dashboard Mockup */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="relative"
                            >
                                {/* Decorative Glow behind mockup */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-[60px] rounded-full opacity-50" />

                                <div className="relative bg-[#0B1221] border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm">
                                    {/* Mockup Header */}
                                    <div className="h-10 border-b border-white/10 bg-white/5 flex items-center px-4 gap-2">
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                        </div>
                                    </div>

                                    {/* Mockup Content Grid */}
                                    <div className="p-6 grid gap-4">
                                        {/* Widget 1: Tracking Stats */}
                                        <div className="bg-[#020617] rounded-xl p-4 border border-white/5">
                                            <div className="flex justify-between items-center mb-4">
                                                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                                                    <Package size={14} className="text-blue-400" /> Tracking
                                                </h4>
                                                <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full">En vivo</span>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <div className="text-2xl font-bold text-white">1,248</div>
                                                    <div className="text-xs text-text-muted">Paquetes hoy</div>
                                                </div>
                                                <div className="h-10 flex items-end gap-1">
                                                    {[40, 70, 50, 90, 60, 80].map((h, i) => (
                                                        <div key={i} className="w-2 bg-primary/40 rounded-t-sm" style={{ height: `${h}%` }} />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            {/* Widget 2: Billing */}
                                            <div className="bg-[#020617] rounded-xl p-4 border border-white/5">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="p-1.5 bg-purple-500/10 rounded-lg text-purple-400">
                                                        <FileText size={14} />
                                                    </div>
                                                    <span className="text-xs font-semibold text-white">Facturado</span>
                                                </div>
                                                <div className="text-xl font-bold text-white">$4,850</div>
                                                <div className="text-[10px] text-green-400 flex items-center gap-1 mt-1">
                                                    <Zap size={10} /> +12% vs mes anterior
                                                </div>
                                            </div>

                                            {/* Widget 3: Support/Pending */}
                                            <div className="bg-[#020617] rounded-xl p-4 border border-white/5">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="p-1.5 bg-orange-500/10 rounded-lg text-orange-400">
                                                        <Clock size={14} />
                                                    </div>
                                                    <span className="text-xs font-semibold text-white">Pendientes</span>
                                                </div>
                                                <div className="text-xl font-bold text-white">12</div>
                                                <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
                                                    <div className="bg-orange-400 h-full rounded-full w-[30%]" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Badge */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5, type: 'spring' }}
                                    className="absolute -right-4 top-10 bg-white text-[#020617] p-4 rounded-xl shadow-xl max-w-[180px]"
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white" />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-xs font-bold leading-tight">
                                        +500 empresas usan BoxExpress
                                    </p>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 6. PRICING B2B (Licencias de Operación) */}
                <section id="precios" className="py-24 px-4 relative">
                    <div className="container mx-auto max-w-6xl">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-800 pb-8">
                            <div>
                                <h2 className="text-3xl font-bold mb-3 tracking-tight text-gray-200">
                                    Licencias de Operación
                                </h2>
                                <p className="text-gray-400 text-lg max-w-2xl">
                                    Infraestructura digital para control de carga y facturación.
                                </p>
                            </div>
                            <div className="mt-6 md:mt-0">
                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/10 border border-blue-900/20 rounded-md text-sm font-bold text-blue-200 uppercase tracking-wider">
                                    <Globe size={14} /> Software Profesional
                                </span>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            {/* LICENCIA STANDARD */}
                            <div className="bg-[#0E1218] rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
                                <div className="p-8 border-b border-white/5">
                                    <h3 className="text-xl font-bold text-gray-200 mb-1">Licencia Standard</h3>
                                    <p className="text-base text-gray-500 mb-6">Para paquetería consolidada.</p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold text-gray-200">$29</span>
                                        <span className="text-base text-gray-500">/mes + setup</span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <ul className="space-y-3 text-base text-gray-400">
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> Módulo de Facturación</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> Base de datos de clientes</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> Tracking interno simple</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> 1 Terminal de usuario</li>
                                    </ul>
                                    <button onClick={() => setIsDemoModalOpen(true)} className="w-full mt-8 py-3 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-base border border-white/5 transition-colors rounded-lg">
                                        Solicitar demostración
                                    </button>
                                </div>
                            </div>

                            {/* LICENCIA PROFESSIONAL (Recommended) */}
                            <div className="bg-[#111827] rounded-xl border border-blue-900/30 relative shadow-lg shadow-black/20">
                                <div className="absolute top-0 inset-x-0 h-0.5 bg-blue-600/50 rounded-t-xl"></div>
                                <div className="p-8 border-b border-white/5">
                                    <h3 className="text-xl font-bold text-white mb-1">Licencia Professional</h3>
                                    <p className="text-base text-blue-200/60 mb-6">Control de flujo aéreo/marítimo.</p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold text-white">$69</span>
                                        <span className="text-base text-gray-500">/mes + setup</span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <ul className="space-y-3 text-base text-gray-300">
                                        <li className="flex gap-3"><div className="mt-0.5 text-blue-500"><Check size={18} /></div> Portal de Clientes Web</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-blue-500"><Check size={18} /></div> Alertas Email Automáticas</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-blue-500"><Check size={18} /></div> Facturación Masiva</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-blue-500"><Check size={18} /></div> Escaneo de Códigos de Barra</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-blue-500"><Check size={18} /></div> 3 Terminales Administrativas</li>
                                    </ul>
                                    <button onClick={() => setIsDemoModalOpen(true)} className="w-full mt-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base transition-colors rounded-lg shadow-sm shadow-blue-900/20">
                                        Agendar presentación
                                    </button>
                                    <p className="text-center text-sm font-medium text-gray-500 mt-4">Implementación guiada incluida</p>
                                </div>
                            </div>

                            {/* LICENCIA ENTERPRISE */}
                            <div className="bg-[#0E1218] rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
                                <div className="p-8 border-b border-white/5">
                                    <h3 className="text-xl font-bold text-gray-200 mb-1">Licencia Enterprise</h3>
                                    <p className="text-base text-gray-500 mb-6">Alta densidad y sucursales.</p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold text-gray-200">$129</span>
                                        <span className="text-base text-gray-500">/mes + setup</span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <ul className="space-y-3 text-base text-gray-400">
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> API de Integración (JSON)</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> Gestión Multimoneda</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> Soporte Técnico Prioritario</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> Usuarios Operativos Ilimitados</li>
                                        <li className="flex gap-3"><div className="mt-0.5 text-gray-600"><Check size={18} /></div> Dominio Personalizado</li>
                                    </ul>
                                    <button onClick={() => setIsDemoModalOpen(true)} className="w-full mt-8 py-3 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-base border border-white/5 transition-colors rounded-lg">
                                        Contactar ventas
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 text-center border-t border-gray-800 pt-8 max-w-2xl mx-auto">
                            <p className="text-base text-gray-500">
                                Precios en USD. Sin contratos forzosos. Cancelación en cualquier momento.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 7. FINAL CTA */}
                <section id="contacto" className="py-24 px-4 text-center relative overflow-hidden bg-[#020617]">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">
                            Toma el control total de tu<br />
                            <span className="text-primary">facturación y logística</span>
                        </h2>
                        <p className="text-lg text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
                            Elimina los puntos ciegos operativos. Centraliza tracking, clientes y cobros en una plataforma diseñada para escalar.
                        </p>

                        <div className="flex flex-col items-center gap-4">
                            <button
                                onClick={() => setIsDemoModalOpen(true)}
                                className="px-10 py-4 bg-primary hover:bg-primary-glow text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-0.5"
                            >
                                Agendar demostración
                            </button>
                            <p className="text-sm text-gray-500 font-medium">
                                Recibe un plan de implementación a medida.
                            </p>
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
            <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
        </div>
    );
};

// CountUp Component for animated numbers
const CountUp = ({ end, duration = 2, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const nodeRef = React.useRef(null);
    const isInView = useInView(nodeRef, { once: true, margin: "-10px" });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const stepTime = Math.abs(Math.floor(duration * 1000 / end));
            const timer = setInterval(() => {
                start += 1;
                setCount(start);
                if (start >= end) clearInterval(timer);
            }, stepTime);
            return () => clearInterval(timer);
        }
    }, [isInView, end, duration]);

    return <span ref={nodeRef}>{count}{suffix}</span>;
};

// Simple Check Icon for benefits (Exported elsewhere or reused)
// I'll keep it here since it was in the original file
export default BusinessLanding;
