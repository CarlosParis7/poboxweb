import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard,
    TrendingUp,
    Ship,
    Plane,
    Truck,
    DollarSign,
    Calendar,
    Filter,
    Download,
    MoreHorizontal
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { downloadExcel } from '../../utils/excel_utils';

// Mock Data for Initial Visualization
const mockKPIs = [
    { title: 'Ingresos Totales', value: '$124,500', change: '+12.5%', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Profit Neto', value: '$42,800', change: '+8.2%', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Margen Promedio', value: '34.2%', change: '+2.1%', icon: LayoutDashboard, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Operaciones Activas', value: '156', change: '+14', icon: Ship, color: 'text-orange-500', bg: 'bg-orange-500/10' },
];

const mockChartData = [
    { name: 'Ene', aereo: 4000, maritimo: 2400, terrestre: 2400 },
    { name: 'Feb', aereo: 3000, maritimo: 1398, terrestre: 2210 },
    { name: 'Mar', aereo: 2000, maritimo: 9800, terrestre: 2290 },
    { name: 'Abr', aereo: 2780, maritimo: 3908, terrestre: 2000 },
    { name: 'May', aereo: 1890, maritimo: 4800, terrestre: 2181 },
    { name: 'Jun', aereo: 2390, maritimo: 3800, terrestre: 2500 },
    { name: 'Jul', aereo: 3490, maritimo: 4300, terrestre: 2100 },
];

const defaultOperations = [
    { id: 'OP-0001', client: 'Goméz Importaciones S.A.', type: 'Marítimo', status: 'En Tránsito', profit: 1240 },
    { id: 'OP-0002', client: 'Tech Solutions Inc.', type: 'Aéreo', status: 'Aduanas', profit: 850 },
    { id: 'OP-0003', client: 'Moda Global', type: 'Marítimo', status: 'En Bodega', profit: 3200 },
    { id: 'OP-0004', client: 'ElectroFast', type: 'Terrestre', status: 'Entregado', profit: 450 },
    { id: 'OP-0005', client: 'Gourmet Foods', type: 'Aéreo', status: 'En Tránsito', profit: 1100 }
];

const OperationsProfit = () => {
    const [operations, setOperations] = useState([]);
    const [showFilters, setShowFilters] = useState(false);
    const [filterType, setFilterType] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        const savedOps = JSON.parse(localStorage.getItem('operations') || '[]');
        setOperations(savedOps.length > 0 ? savedOps : defaultOperations);
    }, []);

    const filteredOperations = operations.filter(op => {
        const matchType = filterType === 'all' || op.type === filterType;
        const matchStatus = filterStatus === 'all' || op.status === filterStatus;
        return matchType && matchStatus;
    });

    const handleDownloadReport = async () => {
        // Prepare data for Excel
        const dataToExport = filteredOperations.map(op => ({
            id: op.id,
            cliente: op.client,
            tipo: op.type,
            estado: op.status,
            profit: op.profit
        }));

        await downloadExcel(dataToExport, `reporte_operaciones_${new Date().getFullYear()}.xlsx`);
    };

    return (
        <div className="p-6 space-y-6 min-h-screen bg-[#0B1221] text-white">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
                <div>
                    <h1 className="text-2xl font-bold">Operaciones & Profit</h1>
                    <p className="text-slate-400">Centro financiero y control de operaciones logísticas</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium border border-white/10 ${showFilters ? 'bg-blue-600 border-blue-500' : 'bg-[#1E293B] hover:bg-[#334155]'}`}
                    >
                        <Filter size={18} />
                        Filtros
                    </button>
                    <button
                        onClick={handleDownloadReport}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-sm font-medium shadow-lg shadow-blue-500/20"
                    >
                        <Download size={18} />
                        Generar Reporte
                    </button>
                </div>
            </div>

            {/* Filter Panel */}
            {showFilters && (
                <div className="p-4 rounded-xl bg-[#1E293B] border border-white/5 animate-in fade-in slide-in-from-top-2">
                    <div className="flex flex-wrap gap-4 items-end">
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Tipo de Transporte</label>
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="bg-[#0B1221] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 w-40 block"
                            >
                                <option value="all">Todos</option>
                                <option value="Aéreo">Aéreo</option>
                                <option value="Marítimo">Marítimo</option>
                                <option value="Terrestre">Terrestre</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Estado</label>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-[#0B1221] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 w-40 block"
                            >
                                <option value="all">Todos</option>
                                <option value="En Tránsito">En Tránsito</option>
                                <option value="Entregado">Entregado</option>
                                <option value="Aduanas">Aduanas</option>
                                <option value="En Bodega">En Bodega</option>
                            </select>
                        </div>
                        <button
                            onClick={() => { setFilterType('all'); setFilterStatus('all'); }}
                            className="px-3 py-2 text-xs text-slate-400 hover:text-white underline"
                        >
                            Limpiar filtros
                        </button>
                    </div>
                </div>
            )}

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockKPIs.map((kpi, index) => (
                    <div key={index} className="p-4 rounded-xl bg-[#1E293B] border border-white/5 space-y-3">
                        <div className="flex items-center justify-between">
                            <div className={`p-2 rounded-lg ${kpi.bg}`}>
                                <kpi.icon size={20} className={kpi.color} />
                            </div>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${kpi.change.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                {kpi.change}
                            </span>
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">{kpi.title}</p>
                            <h3 className="text-2xl font-bold mt-1">{kpi.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-xl bg-[#1E293B] border border-white/5">
                    <h3 className="text-lg font-semibold mb-6">Profit Mensual por Tipo de Operación</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockChartData}>
                                <defs>
                                    <linearGradient id="colorAereo" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorMaritimo" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="name" stroke="#94A3B8" axisLine={false} tickLine={false} tickMargin={10} />
                                <YAxis stroke="#94A3B8" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} tickMargin={10} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155' }}
                                    itemStyle={{ color: '#E2E8F0' }}
                                />
                                <Area type="monotone" dataKey="aereo" stackId="1" stroke="#3B82F6" fill="url(#colorAereo)" />
                                <Area type="monotone" dataKey="maritimo" stackId="1" stroke="#10B981" fill="url(#colorMaritimo)" />
                                <Area type="monotone" dataKey="terrestre" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Info / Quick Stats Panel */}
                <div className="p-6 rounded-xl bg-[#1E293B] border border-white/5 space-y-6">
                    <h3 className="text-lg font-semibold">Desglose Operativo</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-lg bg-[#0F172A]/50">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500/10 rounded-lg"><Plane size={18} className="text-blue-500" /></div>
                                <div>
                                    <p className="font-medium">Aéreo</p>
                                    <p className="text-xs text-slate-400">45 Operaciones</p>
                                </div>
                            </div>
                            <span className="font-bold text-blue-400">$12.5k</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-[#0F172A]/50">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-emerald-500/10 rounded-lg"><Ship size={18} className="text-emerald-500" /></div>
                                <div>
                                    <p className="font-medium">Marítimo</p>
                                    <p className="text-xs text-slate-400">32 Operaciones</p>
                                </div>
                            </div>
                            <span className="font-bold text-emerald-400">$24.8k</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-[#0F172A]/50">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-500/10 rounded-lg"><Truck size={18} className="text-orange-500" /></div>
                                <div>
                                    <p className="font-medium">Terrestre</p>
                                    <p className="text-xs text-slate-400">79 Operaciones</p>
                                </div>
                            </div>
                            <span className="font-bold text-orange-400">$5.5k</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Operations Table Placeholder */}
            <div className="p-6 rounded-xl bg-[#1E293B] border border-white/5">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Ultimas Operaciones</h3>
                    <button className="text-sm text-blue-400 hover:text-blue-300">Ver todas</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-400 text-sm border-b border-white/10">
                                <th className="pb-3 font-medium pl-4">ID</th>
                                <th className="pb-3 font-medium">Cliente</th>
                                <th className="pb-3 font-medium">Tipo</th>
                                <th className="pb-3 font-medium">Estado</th>
                                <th className="pb-3 font-medium text-right pr-4">Profit</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {filteredOperations.map((op) => (
                                <tr key={op.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="py-3 pl-4 font-mono text-slate-300">{op.id}</td>
                                    <td className="py-3">{op.client}</td>
                                    <td className="py-3">
                                        <span className="flex items-center gap-2">
                                            {op.type === 'Aéreo' && <Plane size={14} className="text-blue-400" />}
                                            {op.type === 'Marítimo' && <Ship size={14} className="text-emerald-400" />}
                                            {op.type === 'Terrestre' && <Truck size={14} className="text-orange-400" />}
                                            {op.type}
                                        </span>
                                    </td>
                                    <td className="py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium 
                                            ${op.status === 'En Tránsito' ? 'bg-orange-500/10 text-orange-500' :
                                                op.status === 'Entregado' ? 'bg-emerald-500/10 text-emerald-500' :
                                                    'bg-slate-500/10 text-slate-500'}`}>
                                            {op.status}
                                        </span>
                                    </td>
                                    <td className={`py-3 text-right pr-4 font-bold ${op.profit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        ${op.profit.toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default OperationsProfit;
