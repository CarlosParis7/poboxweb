import React, { useState, useEffect } from 'react';
import { Calculator, PackageOpen, ArrowRight, Plane, Ship, Zap, Info, TrendingUp } from 'lucide-react';

const PublicQuoter = () => {
    const [dimensions, setDimensions] = useState({ length: '', width: '', height: '', weight: '' });
    const [service, setService] = useState('aereo');
    const [result, setResult] = useState(null);
    const [isCalculating, setIsCalculating] = useState(false);

    // Simulated pricing logic (Enterprise dynamic pricing)
    const RATES = {
        aereo: { ratePerLb: 4.50, min: 10 },
        maritimo: { ratePerCbf: 15.00, min: 25 }, // Cubic feet
    };

    const handleCalculate = (e) => {
        e.preventDefault();
        setIsCalculating(true);
        setResult(null);

        setTimeout(() => {
            const { length, width, height, weight } = dimensions;
            const l = parseFloat(length) || 0;
            const w = parseFloat(width) || 0;
            const h = parseFloat(height) || 0;
            const physicalLb = parseFloat(weight) || 0;

            if (service === 'aereo') {
                // Volumetric Weight in lb (L x W x H in inches / 166)
                const volLb = (l * w * h) / 166;
                const billableWeight = Math.max(physicalLb, volLb);
                const cost = Math.max(billableWeight * RATES.aereo.ratePerLb, RATES.aereo.min);

                setResult({
                    billableWeight: billableWeight.toFixed(2) + ' lb',
                    reason: volLb > physicalLb ? 'Cobrado por Peso Volumétrico' : 'Cobrado por Peso Físico',
                    cost: cost.toFixed(2),
                    transit: '3 - 5 Días Hábiles',
                    savings: ((cost * 1.2) - cost).toFixed(2) // Fake savings logic
                });
            } else {
                // Cubic feet (L x W x H in inches / 1728)
                const cuFt = (l * w * h) / 1728;
                // Maritimo usually charges by volume or weight but mostly volume
                const cost = Math.max(cuFt * RATES.maritimo.ratePerCbf, RATES.maritimo.min);

                setResult({
                    billableWeight: cuFt.toFixed(2) + ' pie³ (Ft³)',
                    reason: 'Cobrado por Volumen Comercial',
                    cost: cost.toFixed(2),
                    transit: '15 - 20 Días Hábiles',
                    savings: ((cost * 1.5) - cost).toFixed(2)
                });
            }
            setIsCalculating(false);
        }, 1200);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 fade-in duration-500">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                    <Calculator className="text-primary" /> Cotizador en Línea
                </h1>
                <p className="text-gray-400 mt-2">Calcula tus costos de envío internacionales al instante con nuestras tarifas preferenciales B2B.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Column */}
                <div className="lg:col-span-7 space-y-6">
                    <form onSubmit={handleCalculate} className="bg-[#0f1623] border border-white/5 p-6 rounded-3xl shadow-xl flex flex-col gap-6">

                        {/* Service Selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-3 uppercase tracking-wider">Servicio</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setService('aereo')}
                                    className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all ${service === 'aereo'
                                            ? 'border-primary bg-primary/10 text-primary font-bold shadow-lg shadow-primary/20'
                                            : 'border-white/5 bg-transparent text-gray-400 hover:border-white/20 hover:text-white'
                                        }`}
                                >
                                    <Plane size={20} /> <span className="text-lg">Aéreo</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setService('maritimo')}
                                    className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all ${service === 'maritimo'
                                            ? 'border-blue-500 bg-blue-500/10 text-blue-400 font-bold shadow-lg shadow-blue-500/20'
                                            : 'border-white/5 bg-transparent text-gray-400 hover:border-white/20 hover:text-white'
                                        }`}
                                >
                                    <Ship size={20} /> <span className="text-lg">Marítimo</span>
                                </button>
                            </div>
                        </div>

                        {/* Dimensions */}
                        <div>
                            <div className="flex justify-between items-end mb-3">
                                <label className="block text-sm font-medium text-gray-400 uppercase tracking-wider">Dimensiones (Pulgadas)</label>
                                <PackageOpen size={16} className="text-gray-500" />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-1">
                                    <span className="text-xs text-gray-500 font-medium ml-1">Largo</span>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        placeholder="0"
                                        value={dimensions.length}
                                        onChange={(e) => setDimensions({ ...dimensions, length: e.target.value })}
                                        className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-center text-lg font-mono"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-xs text-gray-500 font-medium ml-1">Ancho</span>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        placeholder="0"
                                        value={dimensions.width}
                                        onChange={(e) => setDimensions({ ...dimensions, width: e.target.value })}
                                        className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-center text-lg font-mono"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <span className="text-xs text-gray-500 font-medium ml-1">Alto</span>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        placeholder="0"
                                        value={dimensions.height}
                                        onChange={(e) => setDimensions({ ...dimensions, height: e.target.value })}
                                        className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-center text-lg font-mono"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Weight */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Peso Físico</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    required
                                    min="0.1"
                                    step="0.1"
                                    placeholder="0"
                                    value={dimensions.weight}
                                    onChange={(e) => setDimensions({ ...dimensions, weight: e.target.value })}
                                    className="w-full bg-[#0B1220] border border-white/10 rounded-xl pl-6 pr-16 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-2xl font-bold font-mono"
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/5 px-3 py-1 rounded-md text-gray-400 font-bold">Lbs</div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isCalculating}
                            className="w-full mt-4 py-4 rounded-2xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-light hover:to-indigo-500 text-white font-bold text-lg shadow-[0_10px_30px_rgba(47,123,255,0.3)] transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70"
                        >
                            {isCalculating ? (
                                <span className="flex items-center gap-2 animate-pulse"><Zap size={20} className="animate-spin-slow" /> Calculando...</span>
                            ) : (
                                <>Calcular Flete <ArrowRight size={20} /></>
                            )}
                        </button>
                    </form>
                </div>

                {/* Result Column */}
                <div className="lg:col-span-5 h-full">
                    {result ? (
                        <div className="h-full bg-gradient-to-br from-[#0f1623] to-[#0A101A] border border-primary/20 rounded-3xl p-8 relative overflow-hidden animate-in zoom-in-95 duration-500 shadow-2xl shadow-primary/10">
                            {/* Decorative background glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />

                            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-8 relative z-10">
                                <TrendingUp className="text-emerald-400" /> Estimación Generada
                            </h3>

                            <div className="space-y-6 relative z-10">
                                <div className="pb-6 border-b border-white/5">
                                    <p className="text-sm text-gray-400 mb-1">Costo Total Estimado</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-6xl font-black text-white tracking-tighter">${result.cost}</span>
                                        <span className="text-xl text-primary font-bold">USD</span>
                                    </div>
                                    <div className="mt-3 flex items-center gap-2 text-sm text-emerald-400 bg-emerald-400/10 w-max px-3 py-1 rounded-full border border-emerald-400/20">
                                        <Zap size={14} /> Ahorras ${result.savings} vs mercado
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Peso Cobrable</p>
                                        <p className="text-lg font-bold text-white font-mono">{result.billableWeight}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Tiempo Tránsito</p>
                                        <p className="text-lg font-bold text-white">{result.transit}</p>
                                    </div>
                                </div>

                                <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex gap-3 text-sm mt-4">
                                    <Info className="min-w-fit text-gray-400" size={18} />
                                    <p className="text-gray-300 leading-relaxed">
                                        Esta tarifa aplica B2B. <strong className="text-white">{result.reason}</strong>. No incluye impuestos locales ni seguro de mercancía (2%).
                                    </p>
                                </div>

                                <button className="w-full mt-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors border border-white/10">
                                    Contactar Ventas para Consolidar
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[400px] border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-center p-8 bg-white/[0.01]">
                            <Calculator size={48} className="text-white/10 mb-4" />
                            <h3 className="text-xl font-bold text-gray-300 mb-2">Ingresa tus datos</h3>
                            <p className="text-gray-500 max-w-xs">Proporciona las dimensiones físicas de tu paquete para recibir una cotización al instante basada en IA.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PublicQuoter;
