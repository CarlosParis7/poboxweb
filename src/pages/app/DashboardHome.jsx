import React, { useState, useEffect } from 'react';
import { Package, FileText, Plus, UserPlus, TrendingUp, DollarSign, Clock, CheckCircle2 } from 'lucide-react';
import { fetchDashboardStats, fetchPackages, fetchInvoices } from '../../data/supabaseData';
import { revenueData } from '../../data/mockData';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, ReferenceLine } from 'recharts';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

// Semantic status config
const STATUS_MAP = {
    'En Tránsito':  { dot: 'bg-primary',  label: 'text-primary',  bg: 'bg-primary/10'  },
    'En Almacén':   { dot: 'bg-warning',   label: 'text-warning',  bg: 'bg-warning/10'  },
    'Entregado':    { dot: 'bg-success',   label: 'text-success',  bg: 'bg-success/10'  },
    'Pendiente':    { dot: 'bg-warning',   label: 'text-warning',  bg: 'bg-warning/10'  },
    'Pagada':       { dot: 'bg-success',   label: 'text-success',  bg: 'bg-success/10'  },
};

function StatusBadge({ status }) {
    const s = STATUS_MAP[status] ?? { dot: 'bg-white/40', label: 'text-text-muted', bg: 'bg-white/5' };
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${s.bg} ${s.label}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${s.dot} shrink-0`} />
            {status}
        </span>
    );
}

const MOCK_STATS = [
    { title: 'Paquetes Total',      value: '47',        change: '+12%',  trend: 'up',   icon: Package,      accent: 'text-primary',  accentBg: 'bg-primary/10'  },
    { title: 'Facturas Pendientes', value: '5',         change: '−5',    trend: 'down', icon: FileText,     accent: 'text-warning',  accentBg: 'bg-warning/10'  },
    { title: 'Por Cobrar',          value: '$1,250',    change: '+5%',   trend: 'up',   icon: Clock,        accent: 'text-accent',   accentBg: 'bg-accent/10'   },
    { title: 'Ingresos Cobrados',   value: '$8,340',    change: '+18%',  trend: 'up',   icon: DollarSign,   accent: 'text-success',  accentBg: 'bg-success/10'  },
];

const OP_METRICS = [
    { label: 'Capacidad de Almacén', value: 78,   color: 'bg-primary', textColor: 'text-primary'  },
    { label: 'Envíos a Tiempo',       value: 96.5, color: 'bg-accent',  textColor: 'text-accent'   },
    { label: 'Tickets Resueltos',     value: 100,  color: 'bg-success', textColor: 'text-success'  },
];

const DashboardHome = () => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const navigate = useNavigate();
    const { openPackageModal, openClientModal, openInvoiceModal } = useOutletContext();
    const [packagesList, setPackagesList] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [stats, setStats] = useState(MOCK_STATS);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            if (!companyId) {
                setPackagesList([
                    { id: 'BOX-10293', client: 'Juan Pérez',      type: 'Electrónica', date: '2026-03-01', weight: '3.2 lb', status: 'En Tránsito' },
                    { id: 'BOX-10294', client: 'María López',     type: 'Ropa',        date: '2026-02-28', weight: '1.5 lb', status: 'En Almacén'  },
                    { id: 'BOX-10295', client: 'Carlos Ruiz',     type: 'Accesorios',  date: '2026-02-25', weight: '0.8 lb', status: 'Entregado'   },
                    { id: 'BOX-10296', client: 'Ana García',      type: 'Libros',      date: '2026-02-20', weight: '4.1 lb', status: 'En Tránsito' },
                    { id: 'BOX-10297', client: 'Pedro Martínez',  type: 'Suplementos', date: '2026-02-18', weight: '2.0 lb', status: 'En Almacén'  },
                ]);
                setInvoices([
                    { id: 'INV-001', client: 'Juan Pérez',   date: '2026-03-01', amount: '$125.00', status: 'Pendiente' },
                    { id: 'INV-002', client: 'María López',  date: '2026-02-28', amount: '$89.50',  status: 'Pendiente' },
                    { id: 'INV-003', client: 'Carlos Ruiz',  date: '2026-02-25', amount: '$340.00', status: 'Pagada'    },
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
            }
            return [{
                id: data.trackingId,
                client: data.client,
                type: data.description,
                date: new Date().toISOString().split('T')[0],
                weight: data.weight.includes('kg') || data.weight.includes('lb') ? data.weight : `${data.weight} lb`,
                status: data.status
            }, ...prev];
        });
    };

    const handleCreatePackage  = () => openPackageModal(null, handleSavePackage);
    const handleEditPackage    = (pkg) => openPackageModal({
        trackingId:  pkg.id,
        client:      pkg.client,
        description: 'Paquete existente',
        weight:      pkg.weight.replace(' lb', ''),
        dimensions:  '10x10x10',
        value:       '50.00',
        status:      pkg.status,
    }, handleSavePackage);
    const handleViewInvoice    = (inv) => openInvoiceModal(inv);

    const pendingInvoices = invoices.filter(inv => inv.status !== 'Pagada');

    return (
        <div className="space-y-8">

            {/* ── Header ── */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1
                        className="font-display font-bold text-white leading-tight"
                        style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', letterSpacing: '-0.025em' }}
                    >
                        Dashboard
                    </h1>
                    <p className="text-text-faint text-sm mt-1">Bienvenido de nuevo, Admin.</p>
                </div>
                <div className="flex gap-2.5">
                    <motion.button
                        onClick={handleCreatePackage}
                        whileHover={{ y: -1, boxShadow: '0 8px 24px rgba(47,123,255,0.28)' }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.16 }}
                        className="bg-primary text-white px-4 py-2.5 rounded-xl font-bold shadow-[0_4px_16px_rgba(47,123,255,0.20)] transition-colors flex items-center gap-2 text-sm cursor-pointer"
                    >
                        <Plus size={16} />
                        Registrar Paquete
                    </motion.button>
                    <motion.button
                        onClick={openClientModal}
                        whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="bg-white/[0.04] hover:bg-white/[0.08] text-text-muted border border-white/[0.09] px-4 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm cursor-pointer"
                    >
                        <UserPlus size={16} />
                        Nuevo Cliente
                    </motion.button>
                </div>
            </div>

            {/* ── KPI Grid ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {MOCK_STATS.map((stat, idx) => {
                    const Icon = stat.icon;
                    const isUp = stat.trend === 'up';
                    return (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, ease, delay: idx * 0.07 }}
                            className="glass-card rounded-2xl p-5 flex flex-col gap-4 hover:-translate-y-0.5 transition-transform duration-200"
                        >
                            {/* Icon + trend */}
                            <div className="flex items-center justify-between">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.accentBg}`}>
                                    <Icon size={17} className={stat.accent} strokeWidth={1.75} />
                                </div>
                                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${isUp ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                                    {stat.change}
                                </span>
                            </div>
                            {/* Value */}
                            <div>
                                <p className="text-[1.75rem] font-bold text-white leading-none tracking-tight tabular-nums">
                                    {stat.value}
                                </p>
                                <p className="text-[12px] text-text-faint mt-1.5 leading-snug">{stat.title}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* ── Charts ── */}
            <div className="grid lg:grid-cols-3 gap-6">

                {/* Revenue area chart */}
                <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 pt-6 pb-4">
                        <div>
                            <h3 className="font-display font-semibold text-white" style={{ letterSpacing: '-0.018em' }}>
                                Ingresos Mensuales
                            </h3>
                            <p className="text-[11px] text-text-faint mt-0.5 flex items-center gap-1">
                                <TrendingUp size={10} className="text-success" />
                                <span className="text-success font-semibold">+18%</span>
                                <span>vs. periodo anterior</span>
                            </p>
                        </div>
                        <select className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-1.5 text-[12px] text-text-muted focus:outline-none cursor-pointer">
                            <option>Últimos 6 meses</option>
                            <option>Este año</option>
                        </select>
                    </div>

                    {/* Chart */}
                    <div className="h-[268px] w-full px-2 pb-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
                                <defs>
                                    {/* Multi-stop fill: bright at top, zero at bottom */}
                                    <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%"   stopColor="#2F7BFF" stopOpacity={0.18} />
                                        <stop offset="55%"  stopColor="#2F7BFF" stopOpacity={0.06} />
                                        <stop offset="100%" stopColor="#2F7BFF" stopOpacity={0}    />
                                    </linearGradient>
                                    {/* Glow filter for the line stroke */}
                                    <filter id="lineGlow" x="-20%" y="-100%" width="140%" height="300%">
                                        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                                        <feMerge>
                                            <feMergeNode in="blur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                <CartesianGrid
                                    strokeDasharray="0"
                                    stroke="rgba(255,255,255,0.035)"
                                    vertical={false}
                                    horizontalPoints={[0]}
                                />
                                <XAxis
                                    dataKey="name"
                                    stroke="transparent"
                                    tick={{ fill: '#8A91A3', fontSize: 11, fontFamily: 'DM Sans, system-ui, sans-serif' }}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={12}
                                />
                                <YAxis
                                    stroke="transparent"
                                    tick={{ fill: '#8A91A3', fontSize: 11, fontFamily: 'DM Sans, system-ui, sans-serif' }}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(v) => `$${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k`}
                                    width={44}
                                />
                                {/* Reference line at peak value */}
                                <ReferenceLine
                                    y={4000}
                                    stroke="rgba(47,123,255,0.15)"
                                    strokeDasharray="4 4"
                                    label={{
                                        value: 'Pico',
                                        position: 'insideTopRight',
                                        fill: '#2F7BFF',
                                        fontSize: 10,
                                        fontFamily: 'DM Sans, system-ui, sans-serif',
                                        opacity: 0.6,
                                        dy: -4,
                                    }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#0d1117',
                                        border: '1px solid rgba(47,123,255,0.18)',
                                        borderRadius: '12px',
                                        padding: '10px 14px',
                                        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                                    }}
                                    labelStyle={{ color: '#8A91A3', fontSize: '11px', marginBottom: '4px', fontFamily: 'DM Sans' }}
                                    itemStyle={{ color: '#fff', fontSize: '14px', fontWeight: 700, fontFamily: 'DM Sans' }}
                                    formatter={(v) => [`$${v.toLocaleString()}`, '']}
                                    cursor={{ stroke: 'rgba(47,123,255,0.2)', strokeWidth: 1, strokeDasharray: '4 3' }}
                                    separator=""
                                />
                                <Area
                                    type="monotone"
                                    dataKey="income"
                                    stroke="#2F7BFF"
                                    strokeWidth={2.5}
                                    fillOpacity={1}
                                    fill="url(#fillRevenue)"
                                    dot={false}
                                    activeDot={{
                                        r: 5,
                                        fill: '#2F7BFF',
                                        stroke: '#07080d',
                                        strokeWidth: 2.5,
                                        filter: 'url(#lineGlow)',
                                    }}
                                    style={{ filter: 'url(#lineGlow)' }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Operational metrics */}
                <div className="glass-card p-6 rounded-2xl flex flex-col">
                    <h3 className="font-display font-semibold text-white mb-7" style={{ letterSpacing: '-0.018em' }}>
                        Estado de Operación
                    </h3>
                    <div className="space-y-6 flex-1">
                        {OP_METRICS.map(({ label, value, color, textColor }) => (
                            <div key={label}>
                                <div className="flex justify-between items-baseline mb-2.5">
                                    <span className="text-[13px] text-text-muted">{label}</span>
                                    <span className={`text-[13px] font-bold tabular-nums ${textColor}`}>{value}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full ${color} rounded-full`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${value}%` }}
                                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 pt-5 border-t border-white/[0.05]">
                        <p className="text-[11px] text-text-faint text-center flex items-center justify-center gap-1.5">
                            <CheckCircle2 size={11} className="text-success" />
                            Actualizado hace 5 minutos
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Recent activity ── */}
            <div className="grid lg:grid-cols-2 gap-6">

                {/* Packages table */}
                <div className="glass-card rounded-2xl overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
                        <h3 className="font-display font-semibold text-white flex items-center gap-2" style={{ letterSpacing: '-0.018em' }}>
                            <Package size={17} className="text-primary" strokeWidth={1.75} />
                            Últimos Paquetes
                        </h3>
                        <button
                            onClick={() => navigate('/app/packages')}
                            className="text-[12px] text-primary/70 hover:text-primary transition-colors cursor-pointer font-medium"
                        >
                            Ver todo
                        </button>
                    </div>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/[0.05]">
                                <th className="py-3 px-6 text-[11px] font-semibold uppercase tracking-[0.07em] text-text-faint">ID</th>
                                <th className="py-3 px-3 text-[11px] font-semibold uppercase tracking-[0.07em] text-text-faint">Cliente</th>
                                <th className="py-3 px-3 text-[11px] font-semibold uppercase tracking-[0.07em] text-text-faint">Estado</th>
                                <th className="py-3 px-6 text-[11px] font-semibold uppercase tracking-[0.07em] text-text-faint text-right">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {packagesList.slice(0, 5).map((pkg, i) => (
                                <motion.tr
                                    key={pkg.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors"
                                >
                                    <td className="py-3.5 px-6 text-[13px] text-white font-mono font-medium">{pkg.id}</td>
                                    <td className="py-3.5 px-3 text-[13px] text-text-muted">{pkg.client}</td>
                                    <td className="py-3.5 px-3">
                                        <StatusBadge status={pkg.status} />
                                    </td>
                                    <td className="py-3.5 px-6 text-right">
                                        <button
                                            onClick={() => handleEditPackage(pkg)}
                                            className="text-[12px] text-primary/70 hover:text-primary font-medium transition-colors cursor-pointer"
                                        >
                                            Editar
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pending invoices */}
                <div className="glass-card rounded-2xl overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
                        <h3 className="font-display font-semibold text-white flex items-center gap-2" style={{ letterSpacing: '-0.018em' }}>
                            <FileText size={17} className="text-warning" strokeWidth={1.75} />
                            Facturas Pendientes
                        </h3>
                        <button
                            onClick={() => navigate('/app/invoices')}
                            className="text-[12px] text-primary/70 hover:text-primary transition-colors cursor-pointer font-medium"
                        >
                            Ver todo
                        </button>
                    </div>
                    <div className="divide-y divide-white/[0.05]">
                        {pendingInvoices.length === 0 && (
                            <p className="py-10 text-center text-text-faint text-sm">Sin facturas pendientes.</p>
                        )}
                        {pendingInvoices.map((inv) => (
                            <motion.div
                                key={inv.id}
                                onClick={() => handleViewInvoice(inv)}
                                whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                                className="flex items-center justify-between px-6 py-4 cursor-pointer transition-colors"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div className="w-9 h-9 rounded-xl bg-warning/10 flex items-center justify-center shrink-0">
                                        <DollarSign size={16} className="text-warning" strokeWidth={1.75} />
                                    </div>
                                    <div>
                                        <p className="text-[13px] text-white font-medium leading-snug">{inv.client}</p>
                                        <p className="text-[11px] text-text-faint mt-0.5">{inv.date} · {inv.id}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[14px] text-white font-bold tabular-nums">{inv.amount}</p>
                                    <StatusBadge status={inv.status} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default DashboardHome;
