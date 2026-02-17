import React from 'react';
import { TrendingUp, Truck, DollarSign } from 'lucide-react';

const EmpresaDashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">Panel Corporativo</h1>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    + Nuevo Envío
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { title: 'Envíos Activos', value: '124', change: '+12%', icon: Truck },
                    { title: 'Ingresos (Mes)', value: '$12.4k', change: '+8%', icon: DollarSign },
                    { title: 'Rendimiento', value: '98%', change: '+2%', icon: TrendingUp },
                    { title: 'Tickets', value: '5', change: '-1', icon: TrendingUp },
                ].map((item, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                                <item.icon size={20} />
                            </div>
                            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                                {item.change}
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold text-white">{item.value}</h3>
                        <p className="text-slate-400 text-sm">{item.title}</p>
                    </div>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl h-64 flex items-center justify-center">
                    <p className="text-slate-500">Gráfico de Rendimiento (Demo)</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl h-64 flex items-center justify-center">
                    <p className="text-slate-500">Distribución Geográfica (Demo)</p>
                </div>
            </div>
        </div>
    );
};

export default EmpresaDashboard;
