import React, { useState } from 'react';
import { Search, Filter, Box, MapPin, Calendar, Scale, X, CheckCircle, Clock } from 'lucide-react';
import { clientPackages } from '../../data/clientMockData';

const ClientPackages = () => {
    const [selectedPackage, setSelectedPackage] = useState(null);

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-3xl font-bold text-white">Mis Paquetes</h1>

                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                        <input
                            type="text"
                            placeholder="Buscar..."
                            className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors text-sm">
                        <Filter size={16} />
                        <span className="hidden sm:inline">Filtrar</span>
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="grid gap-4">
                {clientPackages.map((pkg) => (
                    <div key={pkg.id} className="glass-card p-5 rounded-xl hover:bg-white/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary/10 rounded-xl text-primary mt-1">
                                <Box size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{pkg.desc}</h3>
                                <p className="text-sm text-text-muted font-mono">{pkg.id}</p>
                                <div className="flex flex-wrap gap-3 mt-2 text-xs text-text-muted/80">
                                    <span className="flex items-center gap-1"><MapPin size={12} /> {pkg.origin}</span>
                                    <span className="flex items-center gap-1"><Calendar size={12} /> {pkg.date}</span>
                                    <span className="flex items-center gap-1"><Scale size={12} /> {pkg.weight}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold 
                                ${pkg.status === 'Entregado' ? 'bg-green-500/10 text-green-500' :
                                    pkg.status === 'Listo' ? 'bg-green-500/10 text-green-500' :
                                        'bg-blue-500/10 text-blue-500'
                                }`}>
                                {pkg.status}
                            </span>
                            <button
                                onClick={() => setSelectedPackage(pkg)}
                                className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors"
                            >
                                Ver Detalle
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Detail Modal */}
            {selectedPackage && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
                    <div className="w-full max-w-2xl glass-card rounded-2xl overflow-hidden animate-in zoom-in-95">
                        <div className="p-6 border-b border-white/10 flex justify-between items-start">
                            <div>
                                <h2 className="text-2xl font-bold text-white">{selectedPackage.desc}</h2>
                                <p className="text-primary font-mono">{selectedPackage.id}</p>
                            </div>
                            <button onClick={() => setSelectedPackage(null)} className="p-2 hover:bg-white/10 rounded-full text-text-muted hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
                            {/* Info */}
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs text-text-muted uppercase tracking-wider">Estado Actual</label>
                                    <p className="text-xl font-bold text-white">{selectedPackage.status}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs text-text-muted uppercase tracking-wider">Peso</label>
                                        <p className="text-white">{selectedPackage.weight}</p>
                                    </div>
                                    <div>
                                        <label className="text-xs text-text-muted uppercase tracking-wider">Origen</label>
                                        <p className="text-white">{selectedPackage.origin}</p>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <button className="w-full py-3 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold transition-colors border border-primary/20">
                                        Ver Factura Relacionada
                                    </button>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="relative">
                                <h3 className="text-sm font-bold text-white mb-4">Tracking History</h3>
                                <div className="absolute left-[15px] top-8 bottom-0 w-[2px] bg-white/10" />
                                <div className="space-y-6">
                                    {selectedPackage.history.map((event, idx) => (
                                        <div key={idx} className="relative flex gap-4">
                                            <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 
                                                ${event.done ? 'bg-primary border-primary text-white' : 'bg-[#0B1220] border-white/20 text-text-muted'}`}>
                                                {event.done ? <CheckCircle size={14} /> : <Clock size={14} />}
                                            </div>
                                            <div className={`${event.done ? '' : 'opacity-40'}`}>
                                                <p className="text-white font-medium text-sm">{event.event}</p>
                                                <p className="text-xs text-text-muted">{event.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientPackages;
