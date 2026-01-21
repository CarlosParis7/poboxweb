import React from 'react';
import { Package, Truck, AlertCircle, Search, ArrowRight, Clock } from 'lucide-react';
import { clientPackages, clientInvoices } from '../../data/clientMockData';

const ClientDashboard = () => {
    // KPI Calcs
    const inTransit = clientPackages.filter(p => p.status === 'En Tránsito').length;
    const ready = clientPackages.filter(p => p.status === 'Listo').length;
    const pendingInvoices = clientInvoices.filter(i => i.status === 'Pendiente').length;

    const stats = [
        { label: "En Tránsito", value: inTransit, icon: Truck, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "Listos para Retirar", value: ready, icon: Package, color: "text-green-500", bg: "bg-green-500/10" },
        { label: "Facturas Pendientes", value: pendingInvoices, icon: AlertCircle, color: "text-yellow-500", bg: "bg-yellow-500/10" }
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header & Quick Track */}
            <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Hola, Alejandra</h1>
                    <p className="text-text-muted">Aquí tienes el resumen de tus casilleros.</p>
                </div>
                <div className="relative w-full md:w-96">
                    <input
                        type="text"
                        placeholder="Rastrear paquete (Tracking ID)"
                        className="w-full bg-white/5 border border-white/10 rounded-full pl-6 pr-12 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-full hover:bg-primary-glow transition-all">
                        <Search size={16} />
                    </button>
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, idx) => (
                    <div key={idx} className="glass-card p-6 rounded-2xl flex items-center justify-between hover:bg-white/5 transition-colors">
                        <div>
                            <p className="text-text-muted text-sm font-medium mb-1">{stat.label}</p>
                            <span className="text-4xl font-bold text-white">{stat.value}</span>
                        </div>
                        <div className={`p-4 rounded-full ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="glass-card p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Clock size={20} className="text-primary" />
                        Últimos Movimientos
                    </h3>
                    <button className="text-sm text-primary hover:text-white transition-colors">Ver todo</button>
                </div>

                <div className="space-y-6 relative">
                    <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-white/5" />

                    {clientPackages.slice(0, 3).map((pkg, idx) => (
                        <div key={idx} className="relative pl-8 group">
                            <div className="absolute left-0 top-1.5 w-5 h-5 rounded-full bg-[#0B1220] border-2 border-primary/50 group-hover:border-primary transition-colors z-10" />
                            <div className="flex justify-between items-start p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                                <div>
                                    <h4 className="text-white font-bold">{pkg.desc}</h4>
                                    <p className="text-sm text-text-muted">{pkg.status} • {pkg.origin}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs text-text-muted block">{pkg.date}</span>
                                    <span className="text-xs font-mono text-primary">{pkg.id}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
