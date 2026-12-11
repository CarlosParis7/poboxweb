import React, { useState, useEffect, useCallback } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Package, Users, DollarSign, Clock, Plus, UserPlus, Loader2, ArrowRight } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { fetchPackages, fetchInvoices, fetchCustomers } from '../../data/supabaseData';
import { useDataChanged } from '../../components/AdminModal';
import { useAuth } from '../../context/AuthContext';
import { PACKAGE_STATUSES, STATUS_STYLES } from '../../config/business';

const money = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Cobrado por mes (facturas pagadas), últimos 6 meses.
const monthlyPaid = (invoices) => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
        const key = d.toISOString().slice(0, 7);
        return {
            month: d.toLocaleDateString('es-PA', { month: 'short' }),
            total: invoices.filter(inv => inv.status === 'Pagada' && inv.date?.startsWith(key)).reduce((s, inv) => s + Number(inv.amount_raw), 0),
        };
    });
};

const Kpi = ({ icon: Icon, label, value, hint, to }) => (
    <Link to={to} className="bg-surface-sunken border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors">
        <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">{label}</span>
            <Icon size={18} className="text-primary" aria-hidden="true" />
        </div>
        <p className="text-3xl font-bold text-white">{value}</p>
        {hint && <p className="text-xs text-text-muted mt-1">{hint}</p>}
    </Link>
);

const DashboardHome = () => {
    const { profile } = useAuth();
    const { openPackageModal, openClientModal } = useOutletContext();
    const companyId = profile?.company_id;
    const [data, setData] = useState(null);

    const load = useCallback(async () => {
        if (!companyId) return setData({ packages: [], invoices: [], customers: [] });
        const [packages, invoices, customers] = await Promise.all([fetchPackages(companyId), fetchInvoices(companyId), fetchCustomers(companyId)]);
        setData({ packages, invoices, customers });
    }, [companyId]);

    useEffect(() => { load(); }, [load]);
    useDataChanged(load);

    if (!data) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={28} /></div>;

    const { packages, invoices, customers } = data;
    const active = packages.filter(p => p.status !== 'Entregado');
    const ready = packages.filter(p => p.status === 'Listo para Retiro').length;
    const unpaid = invoices.filter(i => i.status === 'Pendiente' || i.status === 'Vencida');
    const thisMonth = new Date().toISOString().slice(0, 7);
    const paidThisMonth = invoices.filter(i => i.status === 'Pagada' && i.date?.startsWith(thisMonth)).reduce((s, i) => s + Number(i.amount_raw), 0);
    const chart = monthlyPaid(invoices);
    const firstName = profile?.name?.split(' ')[0];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Hola{firstName ? `, ${firstName}` : ''}</h1>
                    <p className="text-text-muted">{active.length} {active.length === 1 ? 'paquete' : 'paquetes'} en curso · {ready} {ready === 1 ? 'listo' : 'listos'} para retiro</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => openClientModal()} className="px-4 py-2.5 rounded-xl border border-white/10 text-white hover:bg-white/5 flex items-center gap-2 text-sm font-semibold">
                        <UserPlus size={16} /> Cliente
                    </button>
                    <button onClick={() => openPackageModal(null)} className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-glow text-snow flex items-center gap-2 text-sm font-semibold">
                        <Plus size={16} /> Registrar paquete
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Kpi icon={Package} label="En curso" value={active.length} hint={`${packages.length} en total`} to="/app/packages" />
                <Kpi icon={Users} label="Clientes" value={customers.length} to="/app/customers" />
                <Kpi icon={Clock} label="Por cobrar" value={money(unpaid.reduce((s, i) => s + Number(i.amount_raw), 0))} hint={`${unpaid.length} ${unpaid.length === 1 ? 'factura' : 'facturas'}`} to="/app/invoices" />
                <Kpi icon={DollarSign} label="Cobrado este mes" value={money(paidThisMonth)} to="/app/invoices" />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <section className="bg-surface-sunken border border-white/10 rounded-2xl p-5">
                    <h2 className="text-white font-bold mb-4">Paquetes por estado</h2>
                    <ul className="space-y-3">
                        {PACKAGE_STATUSES.map(s => {
                            const n = packages.filter(p => p.status === s).length;
                            return (
                                <li key={s}>
                                    <Link to={`/app/packages?status=${encodeURIComponent(s)}`} className="flex items-center justify-between gap-3 group">
                                        <span className={`text-xs font-bold rounded-full border px-2.5 py-1 ${STATUS_STYLES[s]}`}>{s}</span>
                                        <span className="text-white font-semibold group-hover:text-primary">{n}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                <section className="lg:col-span-2 bg-surface-sunken border border-white/10 rounded-2xl p-5">
                    <h2 className="text-white font-bold mb-4">Cobrado por mes</h2>
                    <div className="h-56">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chart} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.03)' }} formatter={v => [money(v), 'Cobrado']}
                                    contentStyle={{ background: '#081325', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff' }} />
                                <Bar dataKey="total" fill="#177EF9" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            </div>

            <section className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                    <h2 className="text-white font-bold">Últimos paquetes</h2>
                    <Link to="/app/packages" className="text-sm text-primary hover:text-white flex items-center gap-1">Ver todos <ArrowRight size={14} /></Link>
                </div>
                {packages.length === 0 ? (
                    <p className="p-8 text-center text-text-muted text-sm">Aún no hay paquetes. Registra el primero cuando llegue a la bodega de Miami.</p>
                ) : (
                    <ul className="divide-y divide-white/5">
                        {packages.slice(0, 6).map(p => (
                            <li key={p._uuid}>
                                <button onClick={() => openPackageModal(p)} className="w-full flex items-center justify-between gap-3 px-5 py-3 hover:bg-white/[0.02] text-left">
                                    <span className="min-w-0">
                                        <span className="block font-mono text-white text-sm">{p.id}</span>
                                        <span className="block text-xs text-text-muted truncate">{p.locker} · {p.client} · {p.date}</span>
                                    </span>
                                    <span className={`text-xs font-bold rounded-full border px-2.5 py-1 shrink-0 ${STATUS_STYLES[p.status] || ''}`}>{p.status}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
};

export default DashboardHome;
