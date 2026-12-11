import React, { useState, useEffect, useCallback } from 'react';
import { FileText, Download, Plus, Search, Loader2 } from 'lucide-react';
import { fetchInvoices, updateInvoice } from '../../data/supabaseData';
import CreateInvoiceModal from '../../components/CreateInvoiceModal';
import { useDataChanged } from '../../components/AdminModal';
import { useAuth } from '../../context/AuthContext';
import { generateInvoicePDF } from '../../utils/invoiceGenerator';
import { INVOICE_STATUSES, INVOICE_STATUS_STYLES } from '../../config/business';

const Invoices = () => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const load = useCallback(async () => {
        if (!companyId) return setLoading(false);
        setInvoices(await fetchInvoices(companyId));
        setLoading(false);
    }, [companyId]);

    useEffect(() => { load(); }, [load]);
    useDataChanged(load);

    const changeStatus = async (inv, status) => {
        setInvoices(list => list.map(i => i._uuid === inv._uuid ? { ...i, status } : i));
        try {
            await updateInvoice(inv._uuid, { status });
        } catch {
            setInvoices(list => list.map(i => i._uuid === inv._uuid ? { ...i, status: inv.status } : i));
            alert('No se pudo actualizar la factura.');
        }
    };

    const q = query.trim().toLowerCase();
    const visible = invoices.filter(i =>
        (!statusFilter || i.status === statusFilter) && (!q || [i.id, i.client].some(v => v?.toLowerCase().includes(q)))
    );
    const pending = invoices.filter(i => i.status === 'Pendiente' || i.status === 'Vencida').reduce((s, i) => s + Number(i.amount_raw), 0);

    return (
        <div className="space-y-6">
            <CreateInvoiceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Facturas</h1>
                    <p className="text-text-muted">Por cobrar: <span className="text-amber-300 font-semibold">${pending.toFixed(2)}</span></p>
                </div>
                <button onClick={() => setIsModalOpen(true)}
                    className="bg-primary hover:bg-primary-glow text-snow px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-[0_2px_12px_rgba(23,126,249,0.25)]">
                    <Plus size={18} /> Nueva factura
                </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} aria-hidden="true" />
                    <input type="search" value={query} onChange={e => setQuery(e.target.value)} aria-label="Buscar facturas"
                        placeholder="Buscar por número o cliente…"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary/40" />
                </div>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} aria-label="Filtrar por estado"
                    className="bg-surface-sunken text-white border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/40">
                    <option value="">Todos los estados</option>
                    {INVOICE_STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
            </div>

            <div className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={28} /></div>
                ) : visible.length === 0 ? (
                    <div className="text-center py-20 px-6">
                        <FileText size={36} className="mx-auto text-white/20 mb-3" />
                        <p className="text-white font-semibold">{invoices.length ? 'Ninguna factura coincide' : 'Aún no hay facturas'}</p>
                        <p className="text-text-muted text-sm mt-1">{invoices.length ? 'Prueba con otro término o estado.' : 'Crea la primera cuando cobres un envío.'}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead>
                                <tr className="bg-white/[0.03] border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                    <th className="py-3.5 px-5 font-semibold">Número</th>
                                    <th className="py-3.5 px-5 font-semibold">Cliente</th>
                                    <th className="py-3.5 px-5 font-semibold">Fecha</th>
                                    <th className="py-3.5 px-5 font-semibold text-right">Monto</th>
                                    <th className="py-3.5 px-5 font-semibold">Estado</th>
                                    <th className="py-3.5 px-5"><span className="sr-only">PDF</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {visible.map(inv => (
                                    <tr key={inv._uuid} className="hover:bg-white/[0.02]">
                                        <td className="py-3.5 px-5 font-mono text-white">{inv.id}</td>
                                        <td className="py-3.5 px-5 text-white">{inv.client}</td>
                                        <td className="py-3.5 px-5 text-text-muted whitespace-nowrap">
                                            {inv.date}{inv.due_date && <span className="block text-xs">vence {inv.due_date}</span>}
                                        </td>
                                        <td className="py-3.5 px-5 text-right text-white font-semibold">{inv.amount}</td>
                                        <td className="py-3.5 px-5">
                                            <select value={inv.status} onChange={e => changeStatus(inv, e.target.value)} aria-label={`Estado de ${inv.id}`}
                                                className={`text-xs font-bold rounded-full border px-3 py-1.5 bg-transparent cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40 ${INVOICE_STATUS_STYLES[inv.status] || ''}`}>
                                                {INVOICE_STATUSES.map(s => <option key={s} className="bg-surface-sunken text-white">{s}</option>)}
                                            </select>
                                            {inv.payment_reported_at && inv.status !== 'Pagada' && (
                                                <span className="block mt-1.5 text-xs text-emerald-300">
                                                    Reporta pago por {inv.payment_method}{inv.payment_ref ? ` (ref. ${inv.payment_ref})` : ''}
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-5 text-right">
                                            <button onClick={() => generateInvoicePDF(inv)} aria-label={`Descargar PDF de ${inv.id}`}
                                                className="p-2 rounded-lg text-text-muted hover:text-white hover:bg-white/5"><Download size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Invoices;
