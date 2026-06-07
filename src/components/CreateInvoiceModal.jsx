import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2, FileText, User, Calendar, DollarSign, FilePlus } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';
import { createInvoice } from '../data/supabaseData';
import { useAuth } from '../context/AuthContext';

const CreateInvoiceModal = ({ isOpen, onClose, onCreate }) => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [formState, setFormState] = useState('idle'); // idle, loading, success
    const [formData, setFormData] = useState({
        client: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Pendiente',
        description: ''
    });
    const modalRef = useRef(null);

    // Custom hook to lock body scroll
    useScrollLock(isOpen);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 100);
        } else {
            setFormState('idle');
            setFormData({
                client: '',
                amount: '',
                date: new Date().toISOString().split('T')[0],
                status: 'Pendiente',
                description: ''
            });
        }
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEscape);
        }
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormState('loading');

        try {
            const cleanAmount = formData.amount.replace(/[$,]/g, '');
            const saved = await createInvoice(companyId, {
                amount: parseFloat(cleanAmount) || 0,
                date: formData.date,
                status: formData.status,
            });

            // Map to the UI format the parent expects
            const newInvoice = {
                id: saved.invoice_number,
                _uuid: saved.id,
                client: formData.client,
                date: saved.date,
                amount: `$${Number(saved.amount).toFixed(2)}`,
                amount_raw: saved.amount,
                status: saved.status,
            };

            onCreate(newInvoice);
            setFormState('success');
        } catch (err) {
            console.error('[CreateInvoiceModal] Error:', err);
            setFormState('idle');
            alert('Error al crear la factura. Intenta de nuevo.');
        }
    };

    if (!isOpen) return null;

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
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 z-10"
                >
                    <X size={20} />
                </button>

                {/* Content */}
                {formState === 'success' ? (
                    <div className="flex flex-col items-center text-center py-8 relative z-10">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-4 animate-in zoom-in">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">¡Factura Creada!</h3>
                        <p className="text-text-muted">
                            La factura ha sido generada y añadida al sistema exitosamente.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => {
                                    setFormState('idle');
                                    setFormData({
                                        client: '',
                                        amount: '',
                                        date: new Date().toISOString().split('T')[0],
                                        status: 'Pendiente',
                                        description: ''
                                    });
                                }}
                                className="px-6 py-2 bg-primary hover:bg-primary-glow rounded-full text-white font-medium transition-colors"
                            >
                                Crear Otra
                            </button>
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
                        <h2 id="invoice-modal-title" className="text-2xl font-bold text-white mb-2 relative flex items-center gap-2">
                            <FilePlus className="text-primary" /> Nueva Factura
                        </h2>
                        <p className="text-text-muted mb-6">
                            Genera una nueva factura para un cliente.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Client Name */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted ml-1">Cliente</label>
                                <div className="relative">
                                    <User size={16} className="absolute left-3 top-3.5 text-white/30" />
                                    <input
                                        required
                                        value={formData.client}
                                        onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="Nombre del cliente o Empresa"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {/* Amount */}
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Monto</label>
                                    <div className="relative">
                                        <DollarSign size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            type="number"
                                            step="0.01"
                                            required
                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>
                                {/* Date */}
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Fecha</label>
                                    <div className="relative">
                                        <Calendar size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            type="date"
                                            required
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted ml-1">Concepto (Opcional)</label>
                                <div className="relative">
                                    <FileText size={16} className="absolute left-3 top-3.5 text-white/30" />
                                    <input
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="Servicios de logística, envío..."
                                    />
                                </div>
                            </div>

                            {/* Status */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted ml-1">Estado Inicial</label>
                                <div className="relative">
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer appearance-none"
                                    >
                                        <option value="Pendiente">Pendiente</option>
                                        <option value="Pagada">Pagada</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={formState === 'loading'}
                                    className="w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all flex items-center justify-center gap-2"
                                >
                                    {formState === 'loading' ? (
                                        <Loader2 className="animate-spin w-5 h-5" />
                                    ) : (
                                        'Crear Factura'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreateInvoiceModal;
