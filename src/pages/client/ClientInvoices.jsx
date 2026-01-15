import React, { useState } from 'react';
import { FileText, Download, CreditCard, ChevronDown, CheckCircle, Loader2 } from 'lucide-react';
import { clientInvoices } from '../../data/clientMockData';

const ClientInvoices = () => {
    const [expandedId, setExpandedId] = useState(null);
    const [payingId, setPayingId] = useState(null);
    const [successId, setSuccessId] = useState(null);

    const handlePay = (id) => {
        setPayingId(id);
        setTimeout(() => {
            setPayingId(null);
            setSuccessId(id);
            // reset success message after 3s
            setTimeout(() => setSuccessId(null), 3000);
        }, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-white">Mis Facturas</h1>

            <div className="space-y-4">
                {clientInvoices.map((inv) => (
                    <div key={inv.id} className="glass-card rounded-2xl overflow-hidden transition-all border border-white/5 hover:border-white/10">
                        {/* Header */}
                        <div
                            className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                            onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${inv.status === 'Pagada' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white">{inv.id}</h3>
                                    <p className="text-sm text-text-muted">{inv.date}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 justify-between md:justify-end">
                                <div className="text-right">
                                    <p className="text-xl font-bold text-white">${inv.amount.toFixed(2)}</p>
                                    <span className={`text-xs font-bold uppercase tracking-wider ${inv.status === 'Pagada' ? 'text-green-500' : 'text-yellow-500'}`}>
                                        {inv.status}
                                    </span>
                                </div>
                                <ChevronDown className={`text-text-muted transition-transform ${expandedId === inv.id ? 'rotate-180' : ''}`} />
                            </div>
                        </div>

                        {/* Expanded Content */}
                        {expandedId === inv.id && (
                            <div className="px-6 pb-6 pt-2 bg-white/5 border-t border-white/5 animate-in slide-in-from-top-2">
                                <div className="space-y-2 mb-6">
                                    {inv.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span className="text-text-muted">{item.desc}</span>
                                            <span className="text-white font-medium">${item.val.toFixed(2)}</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between text-base pt-3 border-t border-white/10 mt-2">
                                        <span className="text-white font-bold">Total</span>
                                        <span className="text-primary font-bold">${inv.amount.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors flex items-center justify-center gap-2">
                                        <Download size={18} />
                                        Descargar PDF
                                    </button>

                                    {inv.status !== 'Pagada' && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handlePay(inv.id); }}
                                            disabled={payingId === inv.id || successId === inv.id}
                                            className="flex-[2] py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {payingId === inv.id ? (
                                                <Loader2 className="animate-spin" />
                                            ) : successId === inv.id ? (
                                                <>
                                                    <CheckCircle size={20} />
                                                    ¡Pagado!
                                                </>
                                            ) : (
                                                <>
                                                    <CreditCard size={18} />
                                                    Pagar Ahora
                                                </>
                                            )}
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
