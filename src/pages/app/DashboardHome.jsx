import React from 'react';
import { ArrowUpRight, ArrowDownRight, Package, FileText } from 'lucide-react';
import { stats, packages, invoices } from '../../data/mockData';

const DashboardHome = () => {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                <p className="text-text-muted">Bienvenido de nuevo, Admin.</p>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                <stat.icon size={20} />
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-text-muted text-sm font-medium mb-1">{stat.title}</h3>
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Activity Section */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Recent Packages */}
                <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Package size={20} className="text-primary" />
                            Últimos Paquetes
                        </h3>
                        <button className="text-sm text-primary hover:text-white transition-colors">Ver todo</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                    <th className="py-3 px-2">ID</th>
                                    <th className="py-3 px-2">Cliente</th>
                                    <th className="py-3 px-2">Estado</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {packages.slice(0, 5).map((pkg) => (
                                    <tr key={pkg.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="py-3 px-2 text-white font-medium">{pkg.id}</td>
                                        <td className="py-3 px-2 text-text-muted">{pkg.client}</td>
                                        <td className="py-3 px-2">
                                            <span className="px-2 py-1 rounded-full text-xs font-bold bg-white/10 text-white">
                                                {pkg.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pending Invoices */}
                <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <FileText size={20} className="text-yellow-500" />
                            Facturas Pendientes
                        </h3>
                        <button className="text-sm text-primary hover:text-white transition-colors">Ver todo</button>
                    </div>
                    <div className="space-y-4">
                        {invoices.filter(inv => inv.status !== 'Pagada').map((inv) => (
                            <div key={inv.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 font-bold">
                                        $
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium text-sm">{inv.client}</h4>
                                        <p className="text-xs text-text-muted">{inv.date} • {inv.id}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-white font-bold">{inv.amount}</p>
                                    <span className="text-xs text-yellow-500 font-medium">{inv.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
