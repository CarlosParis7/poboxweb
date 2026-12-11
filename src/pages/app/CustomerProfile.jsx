import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Loader2, Package, FileText } from 'lucide-react';
import { fetchCustomer, fetchCustomerAccount } from '../../data/supabaseData';
import { useDataChanged } from '../../components/AdminModal';
import { STATUS_STYLES } from '../../config/business';

const money = (n) => `$${Number(n || 0).toFixed(2)}`;

const CustomerProfile = () => {
    const { id } = useParams();
    const { openPackageModal } = useOutletContext();
    const [customer, setCustomer] = useState(null);
    const [state, setState] = useState('loading');
    const [account, setAccount] = useState(null);

    const load = useCallback(() => {
        fetchCustomer(id).then(c => { setCustomer(c); setState('ok'); }).catch(() => setState('missing'));
    }, [id]);
    useEffect(load, [load]);
    useDataChanged(load);
    useEffect(() => { fetchCustomerAccount(id).then(setAccount).catch(() => {}); }, [id]);

    if (state === 'loading') return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={28} /></div>;
    if (state === 'missing') return (
        <div className="text-center py-20">
            <p className="text-white font-semibold">Cliente no encontrado</p>
            <Link to="/app/customers" className="text-primary mt-3 inline-block">Volver a clientes</Link>
        </div>
    );

    const packages = [...(customer.packages || [])].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    const invoices = [...(customer.invoices || [])].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    const pending = invoices.filter(i => i.status !== 'Pagada' && i.status !== 'Anulada').reduce((s, i) => s + Number(i.amount), 0);
    const paid = invoices.filter(i => i.status === 'Pagada').reduce((s, i) => s + Number(i.amount), 0);
    const active = packages.filter(p => p.status !== 'Entregado').length;

    return (
        <div className="space-y-6">
            <Link to="/app/customers" className="inline-flex items-center gap-2 text-text-muted hover:text-white text-sm"><ArrowLeft size={16} /> Clientes</Link>

            <div className="bg-surface-sunken border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary text-2xl font-bold shrink-0">
                    {customer.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                    <h1 className="text-2xl font-bold text-white">{customer.name}</h1>
                    <p className="font-mono text-primary font-semibold">{customer.locker_id} <span className="text-text-muted font-sans font-normal">· {customer.type}</span></p>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 text-sm text-text-muted">
                        {customer.email && <a href={`mailto:${customer.email}`} className="flex items-center gap-1.5 hover:text-white"><Mail size={14} />{customer.email}</a>}
                        {customer.phone && <span className="flex items-center gap-1.5"><Phone size={14} />{customer.phone}</span>}
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-6 text-center">
                    {[['Activos', active, 'text-white'], ['Por cobrar', money(pending), pending > 0 ? 'text-amber-300' : 'text-white'], ['Pagado', money(paid), 'text-emerald-300']].map(([label, value, color]) => (
                        <div key={label}>
                            <p className={`text-xl font-bold ${color}`}>{value}</p>
                            <p className="text-xs text-text-muted uppercase tracking-wider">{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {account && (
                <div className="bg-surface-sunken border border-white/10 rounded-2xl p-5 grid gap-5 md:grid-cols-2 text-sm">
                    <div>
                        <p className="text-text-muted">Cómo recibe</p>
                        <p className="mt-1 text-white font-semibold">{account.delivery_mode === 'delivery' ? 'A domicilio' : 'Retira en sucursal'}</p>
                        {account.delivery_mode === 'delivery' && (account.address ? (
                            <p className="mt-1 text-text-muted leading-relaxed">
                                {account.address.recipient}{account.address.phone ? `, ${account.address.phone}` : ''}<br />
                                {account.address.address}, {account.address.district}, {account.address.province}
                                {account.address.reference && <><br />{account.address.reference}</>}
                            </p>
                        ) : <p className="mt-1 text-amber-300">Sin dirección principal todavía.</p>)}
                    </div>
                    <div>
                        <p className="text-text-muted">Autorizados para retirar</p>
                        {account.people.length
                            ? account.people.map((p) => <p key={p.id_number} className="mt-1 text-white">{p.name} <span className="text-text-muted">({p.id_number})</span></p>)
                            : <p className="mt-1 text-white">Nadie más</p>}
                    </div>
                </div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
                <section className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                    <h2 className="px-5 py-4 border-b border-white/10 text-white font-bold flex items-center gap-2"><Package size={18} className="text-primary" /> Paquetes ({packages.length})</h2>
                    {packages.length === 0 ? <p className="p-6 text-sm text-text-muted">Sin paquetes todavía.</p> : (
                        <ul className="divide-y divide-white/5">
                            {packages.map(p => (
                                <li key={p.id}>
                                    <button onClick={() => openPackageModal({ _uuid: p.id, id: p.tracking_number, customer_id: p.customer_id, description: p.description, weight: p.weight, status: p.status })}
                                        className="w-full flex items-center justify-between gap-3 px-5 py-3 hover:bg-white/[0.02] text-left">
                                        <span className="min-w-0">
                                            <span className="block font-mono text-white text-sm">{p.tracking_number}</span>
                                            <span className="block text-xs text-text-muted truncate">{p.description} · {p.weight} · {p.created_at.slice(0, 10)}</span>
                                        </span>
                                        <span className={`text-xs font-bold rounded-full border px-2.5 py-1 shrink-0 ${STATUS_STYLES[p.status] || ''}`}>{p.status}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                    <h2 className="px-5 py-4 border-b border-white/10 text-white font-bold flex items-center gap-2"><FileText size={18} className="text-primary" /> Facturas ({invoices.length})</h2>
                    {invoices.length === 0 ? <p className="p-6 text-sm text-text-muted">Sin facturas todavía.</p> : (
                        <ul className="divide-y divide-white/5">
                            {invoices.map(i => (
                                <li key={i.id} className="flex items-center justify-between px-5 py-3">
                                    <span>
                                        <span className="block font-mono text-white text-sm">{i.invoice_number}</span>
                                        <span className="block text-xs text-text-muted">{i.date}</span>
                                    </span>
                                    <span className="text-right">
                                        <span className="block text-white font-semibold">{money(i.amount)}</span>
                                        <span className={`text-xs ${i.status === 'Pagada' ? 'text-emerald-300' : 'text-amber-300'}`}>{i.status}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
};

export default CustomerProfile;
