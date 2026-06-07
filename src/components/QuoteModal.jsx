import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Calculator, Box, Scale, Truck, DollarSign, ArrowRight, Info } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';

const QuoteModal = ({ isOpen, onClose }) => {
    const [result, setResult] = useState(null);
    const [formData, setFormData] = useState({
        weight: '',
        length: '',
        width: '',
        height: '',
        type: 'standard', // standard, express
        declaredValue: ''
    });
    const modalRef = useRef(null);

    useScrollLock(isOpen);

    useEffect(() => {
        if (isOpen) {
            setFormData({
                weight: '',
                length: '',
                width: '',
                height: '',
                type: 'standard',
                declaredValue: ''
            });
            setResult(null);
            setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 100);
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

    const handleCalculate = (e) => {
        e.preventDefault();

        // Simple calculation logic for demo purposes
        const weight = parseFloat(formData.weight) || 0;
        const volWeight = (parseFloat(formData.length) * parseFloat(formData.width) * parseFloat(formData.height)) / 166;
        const chargeableWeight = Math.max(weight, volWeight);

        const baseRate = formData.type === 'express' ? 4.50 : 2.75;
        const shippingCost = chargeableWeight * baseRate;
        const insurance = (parseFloat(formData.declaredValue) || 0) * 0.015;
        const handling = 5.00;

        const total = shippingCost + insurance + handling;

        setResult({
            chargeableWeight: chargeableWeight.toFixed(2),
            shippingCost: shippingCost.toFixed(2),
            insurance: insurance.toFixed(2),
            handling: handling.toFixed(2),
            total: total.toFixed(2)
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                ref={modalRef}
                className="relative z-[1001] w-full max-w-lg glass-card rounded-3xl p-8 overflow-hidden animate-in zoom-in-95 duration-200 shadow-xl"
            >
                {/* Glow Effects */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-[60px] pointer-events-none" />

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 z-10"
                >
                    <X size={20} />
                </button>

                <div className="relative z-10">
                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                        <Calculator className="text-purple-500" /> Cotización Rápida
                    </h2>
                    <p className="text-text-muted mb-6">
                        Calcula el costo estimado de envío basado en peso y dimensiones.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <form onSubmit={handleCalculate} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-text-muted ml-1">Peso (Lb)</label>
                                <div className="relative">
                                    <Scale size={14} className="absolute left-3 top-3 text-white/30" />
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.1"
                                        required
                                        value={formData.weight}
                                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:ring-1 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all placeholder-white/10"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-text-muted ml-1">Largo</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={formData.length}
                                        onChange={(e) => setFormData({ ...formData, length: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:ring-1 focus:ring-purple-500/50"
                                        placeholder="L"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-text-muted ml-1">Ancho</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={formData.width}
                                        onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:ring-1 focus:ring-purple-500/50"
                                        placeholder="W"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-text-muted ml-1">Alto</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={formData.height}
                                        onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:ring-1 focus:ring-purple-500/50"
                                        placeholder="H"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-medium text-text-muted ml-1">Valor Declarado ($)</label>
                                <div className="relative">
                                    <DollarSign size={14} className="absolute left-3 top-3 text-white/30" />
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={formData.declaredValue}
                                        onChange={(e) => setFormData({ ...formData, declaredValue: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:ring-1 focus:ring-purple-500/50 placeholder-white/10"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-medium text-text-muted ml-1">Servicio</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, type: 'standard' })}
                                        className={`px-3 py-2 rounded-xl text-sm border transition-all ${formData.type === 'standard' ? 'bg-purple-500/20 border-purple-500 text-white' : 'bg-surface/50 border-white/10 text-text-muted hover:bg-white/5'}`}
                                    >
                                        Estándar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, type: 'express' })}
                                        className={`px-3 py-2 rounded-xl text-sm border transition-all ${formData.type === 'express' ? 'bg-purple-500/20 border-purple-500 text-white' : 'bg-surface/50 border-white/10 text-text-muted hover:bg-white/5'}`}
                                    >
                                        Express
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full mt-2 px-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold shadow-lg shadow-purple-900/20 transition-all flex items-center justify-center gap-2"
                            >
                                Calcular <ArrowRight size={16} />
                            </button>
                        </form>

                        {/* Result Panel */}
                        <div className="bg-surface/30 rounded-2xl p-6 border border-white/5 flex flex-col justify-center relative overflow-hidden">
                            {result ? (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 space-y-4">
                                    <div className="text-center pb-4 border-b border-white/10">
                                        <p className="text-sm text-text-muted mb-1">Costo Estimado</p>
                                        <div className="text-4xl font-bold text-white tracking-tight flex items-start justify-center gap-1">
                                            <span className="text-lg mt-1 text-purple-400">$</span>
                                            {result.total}
                                        </div>
                                    </div>

                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between text-text-muted">
                                            <span>Flete ({formData.type === 'express' ? 'Express' : 'Std'})</span>
                                            <span className="text-white">${result.shippingCost}</span>
                                        </div>
                                        <div className="flex justify-between text-text-muted">
                                            <span>Seguro (1.5%)</span>
                                            <span className="text-white">${result.insurance}</span>
                                        </div>
                                        <div className="flex justify-between text-text-muted">
                                            <span>Manejo</span>
                                            <span className="text-white">${result.handling}</span>
                                        </div>
                                        <div className="flex justify-between text-text-muted pt-2 border-t border-white/5">
                                            <span>Peso Cobrable</span>
                                            <span className="text-purple-300">{result.chargeableWeight} Lb</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 flex gap-3">
                                        <Info size={16} className="text-blue-400 shrink-0 mt-0.5" />
                                        <p className="text-xs text-blue-200/80 leading-relaxed">
                                            * Esta cotización es un estimado. El costo final puede variar según peso/volumen real verificado en almacén.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center text-text-muted space-y-3 opacity-60">
                                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                                        <Box size={32} />
                                    </div>
                                    <p className="text-sm">Ingresa los datos para ver el desglose de costos aquí.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuoteModal;
