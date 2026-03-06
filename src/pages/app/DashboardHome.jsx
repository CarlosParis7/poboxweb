import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight, Package, FileText, Plus, UserPlus, Send, BarChart3, Loader2 } from 'lucide-react';
import { fetchDashboardStats, fetchPackages, fetchInvoices } from '../../data/supabaseData';
import { revenueData } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const DashboardHome = () => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const navigate = useNavigate();
    const { openPackageModal, openClientModal, openInvoiceModal } = useOutletContext();
    const [packagesList, setPackagesList] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            if (!companyId) {
                // Demo mode — use mock data
                setStats([
                    { title: "Paquetes Total", value: "47", change: "+12%", color: "text-blue-500", bg: "bg-blue-500/10" },
                    { title: "Facturas Pendientes", value: "5", change: "-5", color: "text-yellow-500", bg: "bg-yellow-500/10" },
                    { title: "Por Cobrar", value: "$1,250.00", change: "+5%", color: "text-red-500", bg: "bg-red-500/10" },
                    { title: "Ingresos Cobrados", value: "$8,340.00", change: "+18%", color: "text-green-500", bg: "bg-green-500/10" },
                ]);
                setPackagesList([
                    { id: 'BOX-10293', client: 'Juan Pérez', type: 'Electrónica', date: '2026-03-01', weight: '3.2 lb', status: 'En Tránsito' },
                    { id: 'BOX-10294', client: 'María López', type: 'Ropa', date: '2026-02-28', weight: '1.5 lb', status: 'En Almacén' },
                    { id: 'BOX-10295', client: 'Carlos Ruiz', type: 'Accesorios', date: '2026-02-25', weight: '0.8 lb', status: 'Entregado' },
                    { id: 'BOX-10296', client: 'Ana García', type: 'Libros', date: '2026-02-20', weight: '4.1 lb', status: 'En Tránsito' },
                    { id: 'BOX-10297', client: 'Pedro Martínez', type: 'Suplementos', date: '2026-02-18', weight: '2.0 lb', status: 'En Almacén' },
                ]);
                setInvoices([
                    { id: 'INV-001', client: 'Juan Pérez', date: '2026-03-01', amount: '$125.00', status: 'Pendiente' },
                    { id: 'INV-002', client: 'María López', date: '2026-02-28', amount: '$89.50', status: 'Pendiente' },
                    { id: 'INV-003', client: 'Carlos Ruiz', date: '2026-02-25', amount: '$340.00', status: 'Pagada' },
                ]);
                setLoading(false);
                return;
            }
            const [statsData, pkgData, invData] = await Promise.all([
                fetchDashboardStats(companyId),
                fetchPackages(companyId),
                fetchInvoices(companyId),
            ]);
            setStats(statsData);
            setPackagesList(pkgData);
            setInvoices(invData);
            setLoading(false);
        };
        load();
    }, [companyId]);

    const handleSavePackage = (data) => {
        setPackagesList(prev => {
            const existingIndex = prev.findIndex(p => p.id === data.trackingId);
            if (existingIndex >= 0) {
                const updated = [...prev];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    client: data.client,
                    type: data.description,
                    weight: data.weight.includes('kg') || data.weight.includes('lb') ? data.weight : `${data.weight} lb`,
                    status: data.status
                };
                return updated;
            } else {
                return [{
                    id: data.trackingId,
                    client: data.client,
                    type: data.description,
                    date: new Date().toISOString().split('T')[0],
                    weight: data.weight.includes('kg') || data.weight.includes('lb') ? data.weight : `${data.weight} lb`,
                    status: data.status
                }, ...prev];
            }
        });
    };

    const handleCreatePackage = () => {
        openPackageModal(null, handleSavePackage);
    };

    const handleEditPackage = (pkg) => {
        // Map table data to form data structure if needed, or pass as is if matches
        const data = {
            trackingId: pkg.id, // Assuming id matches format
            client: pkg.client, // This might need mapping back to ID if strictly validated
            description: 'Paquete existente', // Mock description as it's not in table
            weight: pkg.weight.replace(' lb', ''),
            dimensions: '10x10x10', // Mock
            value: '50.00', // Mock
            status: pkg.status
        };
        openPackageModal(data, handleSavePackage);
    };

    const handleViewInvoice = (inv) => {
        openInvoiceModal(inv);
    };

    return (
        <div className="space-y-8">
            {/* Header & Quick Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                    <p className="text-text-muted">Bienvenido de nuevo, Admin.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleCreatePackage}
                        className="bg-primary hover:bg-primary-glow text-white px-4 py-2.5 rounded-xl font-bold shadow-lg transition-all flex items-center gap-2 text-sm"
                    >
                        <Plus size={18} />
                        Registrar Paquete
                    </button>
                    <button
                        onClick={openClientModal}
                        className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-4 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 text-sm"
                    >
                        <UserPlus size={18} />
                        Nuevo Cliente
                    </button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => {
                    const icons = [Package, FileText, ArrowDownRight, ArrowUpRight];
                    const Icon = icons[idx] || Package;
                    return (
                        <div key={idx} className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                    <Icon size={20} />
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {stat.change}
                                </span>
                            </div>
                            <h3 className="text-text-muted text-sm font-medium mb-1">{stat.title}</h3>
                            <p className="text-3xl font-bold text-white">{stat.value}</p>
                        </div>
                    );
                })}
            </div>



            {/* Charts Section */}
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <BarChart3 size={20} className="text-primary" />
                            Ingresos Mensuales
                        </h3>
                        <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-xs text-text-muted focus:outline-none">
                            <option>Últimos 6 meses</option>
                            <option>Este año</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2F7BFF" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#2F7BFF" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    stroke="#ecf0f1"
                                    fontSize={12}
                                    opacity={0.5}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="#ecf0f1"
                                    fontSize={12}
                                    opacity={0.5}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `$${value}`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0B1221', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                    cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }}
                                />
                                <Area type="monotone" dataKey="income" stroke="#2F7BFF" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-2xl flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-[40px] pointer-events-none" />

                    <h3 className="text-lg font-bold text-white mb-6 relative z-10">Estado de Operación</h3>

                    <div className="space-y-6 relative z-10">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-text-muted">Capacidad de Almacén</span>
                                <span className="text-sm font-bold text-white">78%</span>
                            </div>
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 w-[78%]" />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-text-muted">Envíos a Tiempo</span>
                                <span className="text-sm font-bold text-white">96.5%</span>
                            </div>
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 w-[96.5%]" />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-text-muted">Tickets Resueltos</span>
                                <span className="text-sm font-bold text-white">100%</span>
                            </div>
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-full" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/5">
                        <p className="text-xs text-text-muted text-center">
                            Última actualización: Hace 5 minutos
                        </p>
                    </div>
                </div>
            </div>

            {/* Recent Activity Section */}
            {/* Recent Activity Section */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Recent Packages */}
                <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Package size={20} className="text-primary" />
                            Últimos Paquetes
                        </h3>
                        <button
                            onClick={() => navigate('/app/packages')}
                            className="text-sm text-primary hover:text-white transition-colors"
                        >
                            Ver todo
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                    <th className="py-3 px-2">ID</th>
                                    <th className="py-3 px-2">Cliente</th>
                                    <th className="py-3 px-2">Estado</th>
                                    <th className="py-3 px-2 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {packagesList.slice(0, 5).map((pkg) => (
                                    <tr key={pkg.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="py-3 px-2 text-white font-medium">{pkg.id}</td>
                                        <td className="py-3 px-2 text-text-muted">{pkg.client}</td>
                                        <td className="py-3 px-2">
                                            <span className="px-2 py-1 rounded-full text-xs font-bold bg-white/10 text-white">
                                                {pkg.status}
                                            </span>
                                        </td>
                                        <td className="py-3 px-2 text-right">
                                            <button
                                                onClick={() => handleEditPackage(pkg)}
                                                className="text-primary hover:text-white font-medium text-sm"
                                            >
                                                Editar
                                            </button>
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
                        <button
                            onClick={() => navigate('/app/invoices')}
                            className="text-sm text-primary hover:text-white transition-colors"
                        >
                            Ver todo
                        </button>
                    </div>
                    <div className="space-y-4">
                        {invoices.filter(inv => inv.status !== 'Pagada').map((inv) => (
                            <div
                                key={inv.id}
                                onClick={() => handleViewInvoice(inv)}
                                className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 cursor-pointer group"
                            >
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


        </div >
    );
};

export default DashboardHome;
