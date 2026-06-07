import React, { useState, useEffect } from 'react';
import { FileText, Download, CreditCard, ChevronDown, CheckCircle, Loader2 } from 'lucide-react';
import { fetchInvoices } from '../../data/supabaseData';
import StripeCheckoutModal from '../../components/StripeCheckoutModal';
import { useAuth } from '../../context/AuthContext';

const ClientInvoices = () => {
    const { profile } = useAuth();
    const clientName = profile?.name || 'Cliente';
    const companyId = profile?.company_id;
    const [clientInvoices, setClientInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState(null);

    // Payment Modal State
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    useEffect(() => {
        if (companyId) {
            loadData();
        } else {
            // Demo mode — use mock data
            setClientInvoices([
                {
                    id: 'INV-2026-001', client: clientName, date: '2026-03-01', amount: '$125.00', amount_raw: 125, status: 'Pendiente',
                    items: [{ desc: 'Servicio de Flete Internacional', val: 100 }, { desc: 'Gestión Aduanal', val: 18.75 }, { desc: 'Seguro de Carga', val: 6.25 }]
                },
                {
                    id: 'INV-2026-002', client: clientName, date: '2026-02-15', amount: '$89.50', amount_raw: 89.5, status: 'Pagada',
                    items: [{ desc: 'Servicio de Flete Internacional', val: 71.60 }, { desc: 'Gestión Aduanal', val: 13.43 }, { desc: 'Seguro de Carga', val: 4.47 }]
                },
            ]);
            setLoading(false);
        }
    }, [companyId]);

    const loadData = async () => {
        setLoading(true);
        const allInvoices = await fetchInvoices(companyId);
        const myInvoices = allInvoices.filter(i => i.client === clientName);

        const invoicesWithItems = myInvoices.map(inv => ({
            ...inv,
            items: [
                { desc: 'Servicio de Flete Internacional', val: Number(inv.amount_raw) * 0.8 },
                { desc: 'Gestión Aduanal', val: Number(inv.amount_raw) * 0.15 },
                { desc: 'Seguro de Carga', val: Number(inv.amount_raw) * 0.05 },
            ]
        }));

        setClientInvoices(invoicesWithItems);
        setLoading(false);
    };

    const handlePayClick = (invoice) => {
        setSelectedInvoice(invoice);
        setIsCheckoutOpen(true);
    };

    const handlePaymentSuccess = (invoiceId) => {
        // Optimistic UI Update (In a real app, this updates Supabase)
        setClientInvoices(prev =>
            prev.map(inv =>
                inv.id === invoiceId ? { ...inv, status: 'Pagada' } : inv
            )
        );
        setIsCheckoutOpen(false);
        setSelectedInvoice(null);
    };

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <StripeCheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                invoice={selectedInvoice}
                onSuccess={handlePaymentSuccess}
            />

            <h1 className="text-3xl font-bold text-white tracking-tight">Mis Facturas</h1>
            <p className="text-gray-400 mt-2">Visualiza y paga tus facturas pendientes de forma segura.</p>

            <div className="space-y-4 pt-4">
                {clientInvoices.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 border border-dashed border-white/10 rounded-2xl">
                        No tienes facturas generadas.
                    </div>
                ) : clientInvoices.map((inv) => (
                    <div key={inv.id} className="bg-[#0f1623] rounded-2xl overflow-hidden transition-all border border-white/5 hover:border-white/10 hover:shadow-lg">
                        {/* Header */}
                        <div
                            className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                            onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${inv.status === 'Pagada' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white font-mono">{inv.id}</h3>
                                    <p className="text-sm text-gray-400">{inv.date}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 justify-between md:justify-end">
                                <div className="text-right">
                                    <p className={`text-xl font-bold ${inv.status === 'Pagada' ? 'text-white' : 'text-white'}`}>{inv.amount}</p>
                                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${inv.status === 'Pagada' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 'text-amber-400 border-amber-500/20 bg-amber-500/10'}`}>
                                        {inv.status}
                                    </span>
                                </div>
                                <ChevronDown className={`text-gray-500 transition-transform ${expandedId === inv.id ? 'rotate-180' : ''}`} />
                            </div>
                        </div>

                        {/* Expanded Content */}
                        {expandedId === inv.id && (
                            <div className="px-6 pb-6 pt-2 bg-white/[0.02] border-t border-white/5 animate-in slide-in-from-top-2 duration-300">
                                <div className="space-y-3 mb-6">
                                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Detalle de Cargos</h4>
                                    {inv.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span className="text-gray-300">{item.desc}</span>
                                            <span className="text-white font-medium">${item.val.toFixed(2)}</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between text-base pt-3 border-t border-white/10 mt-2">
                                        <span className="text-white font-bold">Total a Pagar</span>
                                        <span className="text-primary font-bold text-lg">{inv.amount}</span>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button className="flex-1 py-3 my-2 rounded-xl bg-[#1E293B] hover:bg-[#334155] border border-white/10 text-white font-medium transition-colors flex items-center justify-center gap-2">
                                        <Download size={18} />
                                        <span className="hidden sm:inline">Descargar PDF</span>
                                    </button>

                                    {inv.status !== 'Pagada' && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handlePayClick(inv); }}
                                            className="flex-[2] py-3 my-2 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-[0_0_20px_rgba(47,123,255,0.3)] transition-all flex items-center justify-center gap-2"
                                        >
                                            <CreditCard size={18} />
                                            Pagar en línea
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ClientInvoices;
