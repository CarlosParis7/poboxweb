import React from 'react';
import { Package, Clock, CheckCircle } from 'lucide-react';

const ClienteDashboard = () => {
    const stats = [
        { label: 'Paquetes en Camino', value: '3', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Entregados (Mes)', value: '12', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        { label: 'Total Paquetes', value: '45', icon: Package, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white">Mi Casillero</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                                <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
                            </div>
                            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="text-lg font-bold text-white">Envíos Recientes</h2>
                </div>
                <div className="p-6 text-center text-slate-500 py-12">
                    <Package size={48} className="mx-auto mb-4 opacity-20" />
                    <p>No hay movimientos recientes para mostrar en esta demo.</p>
                </div>
            </div>
        </div>
    );
};

export default ClienteDashboard;
