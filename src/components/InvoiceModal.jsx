import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2, FileText, DollarSign, Calendar, User, Download, CreditCard } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';
import { generateInvoicePDF } from '../utils/invoiceGenerator';

const InvoiceModal = ({ isOpen, onClose, invoice }) => {
    const [actionState, setActionState] = useState('idle'); // idle, loading, success
    const modalRef = useRef(null);

    // Custom hook to lock body scroll
    useScrollLock(isOpen);

    useEffect(() => {
        if (!isOpen) {
            setActionState('idle');
        }

        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEscape);
        }
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handlePayment = () => {
        setActionState('loading');
        // Simulate API call
        setTimeout(() => {
            setActionState('success');
        }, 1500);
    };

    const handleDownload = () => {
        generateInvoicePDF(invoice);
    };

    if (!isOpen || !invoice) return null;

    return (
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
        >
            {/* Blocking Overlay */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                ref={modalRef}
                className="relative z-[1001] w-full max-w-lg glass-card rounded-3xl p-8 overflow-hidden animate-in zoom-in-95 duration-200 shadow-xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="invoice-modal-title"
            >
                {/* Glow Effects */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-[80px] pointer-events-none" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 z-20"
                >
                    <X size={20} />
                </button>

                {/* Content */}
                {actionState === 'success' ? (
                    <div className="flex flex-col items-center text-center py-8 relative z-10">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-4 animate-in zoom-in">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">¡Pago Exitoso!</h3>
                        <p className="text-text-muted">
                            La factura <span className="text-white font-mono">{invoice.id}</span> ha sido marcada como pagada.
                        </p>
                        <div className="mt-8">
                            <button
                                onClick={onClose}
                                className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-white font-medium transition-colors"
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                                <FileText size={24} />
                            </div>
                            <div>
                                <h2 id="invoice-modal-title" className="text-xl font-bold text-white">
                                    Detalle de Factura
                                </h2>
                                <p className="text-sm text-text-muted font-mono">{invoice.id}</p>
                            </div>
                            <div className={`ml-auto px-3 py-1 rounded-full text-xs font-bold border ${invoice.status === 'Pagada' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                                {invoice.status}
                            </div>
                        </div>

                        {/* Invoice Details Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                                <span className="text-xs text-text-muted flex items-center gap-1">
                                    <User size={12} /> Cliente
                                </span>
                                <p className="text-white font-medium truncate">{invoice.client}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                                <span className="text-xs text-text-muted flex items-center gap-1">
                                    <Calendar size={12} /> Fecha
                                </span>
                                <p className="text-white font-medium">{invoice.date}</p>
                            </div>
                            <div className="col-span-2 p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                                <span className="text-sm text-text-muted flex items-center gap-1">
                                    <DollarSign size={14} /> Total a Pagar
                                </span>
                                <p className="text-2xl font-bold text-white">{invoice.amount}</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-3">
                            {invoice.status !== 'Pagada' && (
                                <button
                                    onClick={handlePayment}
                                    disabled={actionState === 'loading'}
                                    className="w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-lg transition-all flex items-center justify-center gap-2 group"
                                >
                                    {actionState === 'loading' ? (
                                        <Loader2 className="animate-spin w-5 h-5" />
                                    ) : (
                                        <>
                                            <CreditCard size={18} className="group-hover:scale-110 transition-transform" />
                                            Pagar Ahora
                                        </>
                                    )}
                                </button>
                            )}

                            <button
                                onClick={handleDownload}
                                className="w-full px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all flex items-center justify-center gap-2"
                            >
                                <Download size={18} />
                                Descargar PDF
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InvoiceModal;
