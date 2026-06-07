import React, { useState } from 'react';
import { X, CreditCard, Lock, Loader2, CheckCircle, ShieldCheck } from 'lucide-react';

const StripeCheckoutModal = ({ isOpen, onClose, invoice, onSuccess }) => {
    const [step, setStep] = useState('form'); // 'form' -> 'processing' -> 'success'
    const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '', name: '' });

    if (!isOpen || !invoice) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep('processing');

        // Simular llamada a API de Stripe
        setTimeout(() => {
            setStep('success');
            setTimeout(() => {
                onSuccess(invoice.id);
                setStep('form');
            }, 2000);
        }, 2000);
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = matches && matches[0] || '';
        const parts = [];

        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }

        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    const formatExpiry = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        if (v.length >= 2) {
            return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
        }
        return v;
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col relative text-slate-800 animate-in zoom-in-95 duration-300">

                {/* Header Info */}
                <div className="bg-[#0B1220] p-6 text-white relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full pointer-events-none" />

                    <div className="flex justify-between items-start relative z-10 mb-4">
                        <div>
                            <p className="text-gray-400 text-sm font-medium">Pago a <strong className="text-white">BoxExpress Logística</strong></p>
                            <h2 className="text-2xl font-bold mt-1">Factura {invoice.id}</h2>
                        </div>
                        <button onClick={() => { setStep('form'); onClose(); }} className="text-gray-400 hover:text-white transition-colors bg-white/5 p-1.5 rounded-full">
                            <X size={18} />
                        </button>
                    </div>

                    <div className="flex items-baseline gap-2 relative z-10">
                        <span className="text-4xl font-black">{invoice.amount_raw > 0 ? `$${Number(invoice.amount_raw).toFixed(2)}` : invoice.amount}</span>
                        <span className="text-lg font-bold text-gray-400">USD</span>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6">
                    {step === 'form' && (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Card Name */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nombre en la tarjeta</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Ej. Alejandra García"
                                    value={cardDetails.name}
                                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                />
                            </div>

                            {/* Card Number */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Número de tarjeta</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        maxLength="19"
                                        placeholder="0000 0000 0000 0000"
                                        value={cardDetails.number}
                                        onChange={(e) => setCardDetails({ ...cardDetails, number: formatCardNumber(e.target.value) })}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-mono"
                                    />
                                    <CreditCard size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                </div>
                            </div>

                            {/* Expiry & CVC */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Vencimiento</label>
                                    <input
                                        type="text"
                                        required
                                        maxLength="5"
                                        placeholder="MM/AA"
                                        value={cardDetails.expiry}
                                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: formatExpiry(e.target.value) })}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-mono text-center"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">CVC</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            required
                                            maxLength="4"
                                            placeholder="123"
                                            value={cardDetails.cvc}
                                            onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value.replace(/\D/g, '') })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-mono text-center"
                                        />
                                        <Lock size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full mt-2 py-4 rounded-xl bg-[#0a2540] hover:bg-[#001730] text-white font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                            >
                                Pagar {invoice.amount_raw > 0 ? `$${Number(invoice.amount_raw).toFixed(2)}` : invoice.amount}
                            </button>

                            <div className="flex items-center justify-center gap-2 mt-4 text-slate-400">
                                <ShieldCheck size={16} className="text-emerald-500" />
                                <span className="text-xs font-medium">Pagos seguros procesados por Stripe</span>
                            </div>
                        </form>
                    )}

                    {step === 'processing' && (
                        <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in">
                            <div className="relative w-20 h-20 mb-6">
                                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                                <Lock className="absolute inset-0 m-auto text-primary" size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Procesando pago...</h3>
                            <p className="text-slate-500 text-sm max-w-[250px]">Por favor no cierres esta ventana ni presiones Atrás en tu navegador.</p>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in">
                            <div className="w-20 h-20 mb-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce shadow-lg shadow-emerald-500/20">
                                <CheckCircle size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">¡Pago Exitoso!</h3>
                            <p className="text-slate-500 text-sm max-w-[250px]">Tu recibo ha sido enviado por correo electrónico. Redirigiendo...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StripeCheckoutModal;
