import React, { useState, useEffect } from 'react';
import { Package, Truck, AlertCircle, Search, ArrowRight, Clock, ChevronRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPackages, fetchInvoices } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';

const ClientDashboard = () => {
    const { profile } = useAuth();
    const clientName = profile?.name || 'Cliente';
    const companyId = profile?.company_id;
    const [clientPackages, setClientPackages] = useState([]);
    const [clientInvoices, setClientInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (companyId) {
            Promise.all([fetchPackages(companyId), fetchInvoices(companyId)])
                .then(([pkgs, invs]) => { setClientPackages(pkgs); setClientInvoices(invs); })
                .finally(() => setLoading(false));
        } else {
            // Demo mode — use mock data
            setClientPackages([
                { id: 'BOX-10293', client: clientName, type: 'Electrónica', weight: '3.2 lb', date: '2026-03-01', status: 'En Tránsito' },
                { id: 'BOX-10294', client: clientName, type: 'Ropa', weight: '1.5 lb', date: '2026-02-28', status: 'En Almacén' },
                { id: 'BOX-10295', client: clientName, type: 'Accesorios', weight: '0.8 lb', date: '2026-02-25', status: 'Entregado' },
                { id: 'BOX-10296', client: clientName, type: 'Libros', weight: '4.1 lb', date: '2026-02-20', status: 'En Tránsito' },
            ]);
            setClientInvoices([
                { id: 'INV-001', client: clientName, amount: '$25.00', status: 'Pendiente' },
                { id: 'INV-002', client: clientName, amount: '$18.50', status: 'Pagada' },
            ]);
            setLoading(false);
        }
    }, [companyId]);

    // KPI Calcs
    const inTransit = clientPackages.filter(p => p.status === 'En Tránsito').length;
    const ready = clientPackages.filter(p => p.status === 'En Almacén' || p.status === 'Listo').length;
    const pendingInvoices = clientInvoices.filter(i => i.status === 'Pendiente').length;

    const stats = [
        {
            label: "En Tránsito",
            value: inTransit,
            icon: Truck,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
            border: "border-blue-400/20",
            link: "/client/packages?filter=transit",
            action: null
        },
        {
            label: "Listos en Almacén",
            value: ready,
            icon: Package,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
            border: "border-emerald-400/20",
            link: "/client/packages?filter=ready",
            action: "Ver instrucciones"
        },
        {
            label: "Facturas Pendientes",
            value: pendingInvoices,
            icon: AlertCircle,
            color: "text-amber-400",
            bg: "bg-amber-400/10",
            border: "border-amber-400/20",
            link: "/client/invoices",
            action: "Pagar ahora"
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'En Tránsito': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'En Almacén':
            case 'Listo': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            case 'Entregado': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
            case 'Pendiente Pago': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
            default: return 'bg-gray-800 text-gray-400 border-gray-700';
        }
    };

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Header & Quick Track */}
            <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Hola, {clientName}</h1>
                    <p className="text-gray-400">Resumen operativo de tu cuenta corporativa.</p>
                </div>
            </div>

            {/* Tracking Search - High Visibility */}
            <div className="bg-[#0f1623] border border-white/5 p-1 rounded-2xl shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="relative flex items-center">
                    <div className="pl-6 text-gray-500">
                        <Search size={22} />
                    </div>
                    <input
                        type="text"
                        placeholder="Ingresa tu Tracking ID (ej. BOX-10293)"
                        className="w-full bg-transparent border-none px-6 py-5 text-lg text-white placeholder-gray-500 focus:outline-none focus:ring-0 font-medium"
                    />
                    <button className="hidden md:flex items-center gap-2 m-2 px-8 py-3 bg-primary hover:bg-primary-glow text-white rounded-xl font-semibold transition-all shadow-lg shadow-primary/20">
                        Rastrear
                    </button>
                    <button className="md:hidden m-2 p-3 bg-primary text-white rounded-xl">
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, idx) => (
                    <Link
                        key={idx}
                        to={stat.link}
                        className={`group relative overflow-hidden bg-[#0f1623] border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-white/10 hover:translate-y-[-2px] hover:shadow-xl`}
                    >
                        <div className={`absolute top-0 right-0 p-32 rounded-full blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity ${stat.bg}`} />

                        <div className="relative z-10 flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} border ${stat.border}`}>
                                <stat.icon size={24} />
                            </div>
                            {stat.value > 0 && stat.action && (
                                <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                                    {stat.action} <ChevronRight size={12} />
                                </span>
                            )}
                        </div>

                        <div className="relative z-10">
                            <span className="text-4xl font-bold text-white tracking-tight">{stat.value}</span>
                            <p className="text-gray-400 text-sm font-medium mt-1">{stat.label}</p>
                        </div>

                        {/* Hover hint */}
                        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                            <ArrowRight className="text-gray-500" size={20} />
                        </div>
                    </Link>
                ))}
            </div>

            {/* Recent Activity Table */}
            <div className="bg-[#0f1623] border border-white/5 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Clock size={18} className="text-gray-400" />
                        Últimos Movimientos
                    </h3>
                    <Link to="/client/packages" className="text-sm font-medium text-primary hover:text-white transition-colors flex items-center gap-1">
                        Ver todo el historial
                    </Link>
                </div>

                <div className="divide-y divide-white/5">
                    {clientPackages.slice(0, 5).map((pkg, idx) => (
                        <div key={idx} className="group flex flex-col md:flex-row md:items-center justify-between p-5 hover:bg-white/[0.02] transition-colors gap-4 cursor-pointer">
                            {/* Icon & ID */}
                            <div className="flex items-center gap-4 min-w-[200px]">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                                    <Package size={18} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-0.5">Tracking ID</p>
                                    <p className="text-sm font-mono text-white group-hover:text-primary transition-colors">{pkg.id}</p>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="flex-1 min-w-[200px]">
                                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-0.5">Contenido / Tipo</p>
                                <p className="text-sm text-gray-300 font-medium">{pkg.type}</p>
                            </div>

                            {/* Origin */}
                            <div className="min-w-[120px] hidden md:block">
                                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-0.5">Peso</p>
                                <p className="text-sm text-gray-300">{pkg.weight}</p>
                            </div>

                            {/* Date */}
                            <div className="min-w-[120px] hidden md:block">
                                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-0.5">Fecha</p>
                                <p className="text-sm text-gray-300">{pkg.date}</p>
                            </div>

                            {/* Status Endpoint */}
                            <div className="min-w-[140px] flex justify-end">
                                <span className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${getStatusColor(pkg.status)}`}>
                                    {pkg.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
                {clientPackages.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        No tienes actividad reciente. Todos tus paquetes aparecerán aquí.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientDashboard;
