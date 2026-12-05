import React, { useState } from 'react';
import { Search, Package, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { supabase } from '../config/supabase';
import { PACKAGE_STATUSES } from '../config/business';

const STEP_PLACE = {
    'En Miami': 'Bodega Miami, FL',
    'En Tránsito': 'Vuelo Miami → Panamá',
    'En Aduana': 'Aduana de Panamá',
    'Listo para Retiro': 'Sucursal Panamá',
    'Entregado': 'Entregado al cliente',
};
const fmt = (ts) => new Date(ts).toLocaleString('es-PA', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

const Tracking = () => {
    const [trackingId, setTrackingId] = useState('');
    const [result, setResult] = useState(null); // null | 'loading' | 'found' | 'not-found' | 'error'
    const [shipmentData, setShipmentData] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        const id = trackingId.trim();
        if (id.length < 6) return setResult('not-found');
        setResult('loading');
        const { data, error } = await supabase.rpc('track_package', { p_tracking: id });
        if (error) return setResult('error');
        const pkg = data?.[0];
        if (!pkg) return setResult('not-found');
        const current = PACKAGE_STATUSES.indexOf(pkg.status);
        setShipmentData({
            id: pkg.tracking_number,
            status: pkg.status,
            history: PACKAGE_STATUSES.map((step, idx) => ({
                event: step,
                location: STEP_PLACE[step],
                done: idx <= current,
                date: idx === 0 ? fmt(pkg.received_at) : idx === current ? `Actualizado ${fmt(pkg.updated_at)}` : idx < current ? 'Completado' : 'Pendiente',
            })),
        });
        setResult('found');
    };

    return (
        <section id="rastreo" className="py-20 relative overflow-hidden">

            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-muted text-xs font-bold tracking-wider uppercase mb-4">
                        Portal de Rastreo
                    </div>
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4" style={{ letterSpacing: '-0.02em' }}>Rastrea tu envío en tiempo real</h2>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto">
                        Consulta el estado de tu paquete de forma rápida y segura usando tu número de guía.
                    </p>
                </div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} role="search" className="glass p-1.5 md:p-2 rounded-full flex items-center mb-8 shadow-[0_0_50px_rgba(47,123,255,0.1)]">
                    <input
                        type="text"
                        aria-label="Número de tracking"
                        placeholder="Número de tracking (ej: 1Z999AA10123456784)"
                        className="flex-1 bg-transparent border-none text-white px-4 py-2 md:px-6 md:py-3 focus:outline-none placeholder-white/30 text-sm md:text-lg uppercase w-full"
                        value={trackingId}
                        onChange={(e) => setTrackingId(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-primary hover:bg-primary-glow text-white px-4 py-2 md:px-8 md:py-3 rounded-full font-bold transition-all flex items-center gap-2 text-sm md:text-base shrink-0"
                    >
                        {result === 'loading' ? '...' : (
                            <>
                                <Search className="w-4 h-4 md:w-5 md:h-5" />
                                <span className="hidden sm:inline">Rastrear envío</span>
                                <span className="sm:hidden">Buscar</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="text-center -mt-4 mb-12 space-y-6">
                    <p className="text-sm text-text-muted/80">
                        Aquí podrás ver el estado actual de tu envío y su progreso hasta Panamá.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-white/60">
                        <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-primary" />
                            <span>Estado actualizado</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-primary" />
                            <span>Información clara</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-primary" />
                            <span>Sin llamadas ni mensajes</span>
                        </div>
                    </div>
                </div>

                {/* Results */}
                {result === 'not-found' && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center animate-in fade-in zoom-in-95">
                        <AlertTriangle className="mx-auto text-red-400 mb-2" size={32} />
                        <h3 className="text-xl font-bold text-white mb-1">Guía no encontrada</h3>
                        <p className="text-text-muted">Verifica el número. Si tu paquete aún no llega a nuestra bodega de Miami, todavía no aparecerá.</p>
                    </div>
                )}

                {result === 'error' && (
                    <div role="alert" className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center">
                        <h3 className="text-xl font-bold text-white mb-1">No pudimos consultar el rastreo</h3>
                        <p className="text-text-muted">Revisa tu conexión e inténtalo de nuevo.</p>
                    </div>
                )}

                {result === 'found' && shipmentData && (
                    <div className="glass-card rounded-3xl overflow-hidden animate-in fade-in zoom-in-95">
                        <div className="p-6 border-b border-white/10 flex flex-wrap justify-between items-center gap-4 bg-white/5">
                            <div>
                                <span className="text-text-muted text-sm block">Tracking</span>
                                <span className="text-2xl font-mono font-bold text-white">{shipmentData.id}</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full border border-primary/20">
                                <Package size={18} className="text-primary" />
                                <span className="text-primary font-bold uppercase text-sm">{shipmentData.status}</span>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="relative">
                                {/* Timeline Line */}
                                <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-white/10" />

                                <div className="space-y-8">
                                    {shipmentData.history.map((step, idx) => (
                                        <div key={idx} className="relative flex gap-6">
                                            <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-4 border-[#0B1220] ${step.done ? 'bg-primary text-white' : 'bg-surface border-white/20 text-white/20'}`}>
                                                {step.done ? <CheckCircle size={18} /> : <Clock size={18} />}
                                            </div>
                                            <div className={`${step.done ? 'opacity-100' : 'opacity-40'}`}>
                                                <h4 className="text-white font-bold text-lg">{step.event}</h4>
                                                <p className="text-text-muted text-sm">{step.location}</p>
                                                <p className="text-xs text-primary/80 mt-1">{step.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Tracking;
