import React, { useState, useEffect } from 'react';
import {
    FileText,
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    ArrowRight,
    CheckCircle,
    Clock,
    XCircle,
    DollarSign,
    Percent,
    Ship,
    Plane,
    Truck,
    TrendingUp,
    AlertCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data
const mockQuotes = [
    { id: 'COT-0001', client: 'Tech Solutions Inc.', type: 'Aéreo', origin: 'Miami, USA', dest: 'Panamá City', total: 1250.00, cost: 850.00, status: 'Pendiente', date: '20 Feb 2026' },
    { id: 'COT-0002', client: 'Moda Global S.A.', type: 'Marítimo', origin: 'Ningbo, CN', dest: 'Colón, PA', total: 4500.00, cost: 3200.00, status: 'Aprobada', date: '19 Feb 2026' },
    { id: 'COT-0003', client: 'AutoParts 507', type: 'Terrestre', origin: 'San José, CR', dest: 'David, PA', total: 850.00, cost: 780.00, status: 'Rechazada', date: '18 Feb 2026' },
    { id: 'COT-0004', client: 'Gourmet Foods', type: 'Aéreo', origin: 'Madrid, ES', dest: 'Panamá City', total: 2100.00, cost: 1400.00, status: 'Borrador', date: '20 Feb 2026' },
    { id: 'COT-0005', client: 'Construcciones Rápidas', type: 'Marítimo', origin: 'Miami, USA', dest: 'Manzanillo, PA', total: 3200.00, cost: 2100.00, status: 'Pendiente', date: '17 Feb 2026' },
];

const mockChartData = [
    { name: 'S1', valor: 4000 },
    { name: 'S2', valor: 3000 },
    { name: 'S3', valor: 2000 },
    { name: 'S4', valor: 2780 },
    { name: 'S5', valor: 1890 },
    { name: 'S6', valor: 2390 },
    { name: 'Actual', valor: 3490 },
];

const Quotes = () => {
    // Load from LS or use defaults
    const [quotes, setQuotes] = useState(() => {
        const saved = localStorage.getItem('quotes');
        return saved ? JSON.parse(saved) : mockQuotes;
    });

    // Save quotes to LS whenever they change
    useEffect(() => {
        localStorage.setItem('quotes', JSON.stringify(quotes));
    }, [quotes]);

    const [selectedQuote, setSelectedQuote] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isNewQuoteOpen, setIsNewQuoteOpen] = useState(false);

    // New Quote Form State
    const [newQuote, setNewQuote] = useState({
        client: '',
        type: 'Aéreo',
        origin: '',
        dest: '',
        total: '',
        cost: '',
        status: 'Borrador'
    });
    const [showCostBreakdown, setShowCostBreakdown] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Derived state for real-time calculation in modal
    const projectedProfit = (parseFloat(newQuote.total) || 0) - (parseFloat(newQuote.cost) || 0);
    const projectedMargin = (parseFloat(newQuote.total) > 0)
        ? ((projectedProfit / parseFloat(newQuote.total)) * 100).toFixed(1)
        : 0;

    const isHighMargin = parseFloat(projectedMargin) > 50;

    const filteredQuotes = quotes.filter(quote =>
        quote.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.dest.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleCreateQuote = (e) => {
        e.preventDefault();
        const id = `COT-000${quotes.length + 1}`;
        const date = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

        const quoteToAdd = {
            id,
            ...newQuote,
            total: parseFloat(newQuote.total),
            cost: parseFloat(newQuote.cost) || 0,
            date
        };

        const newQuotesList = [quoteToAdd, ...quotes];
        setQuotes(newQuotesList);

        setIsNewQuoteOpen(false);
        setNewQuote({ client: '', type: 'Aéreo', origin: '', dest: '', total: '', cost: '', status: 'Borrador' });

        // Open detail view immediately to allow conversion
        setSelectedQuote(quoteToAdd);
        setIsDetailOpen(true);
    };

    // "Convertir en Operación" with LocalStorage persistence
    const handleConvert = (quoteId) => {
        const quote = quotes.find(q => q.id === quoteId);
        if (!quote) return;

        // 1. Update Quote Status
        const updatedQuotes = quotes.map(q =>
            q.id === quoteId ? { ...q, status: 'Aprobada' } : q
        );
        setQuotes(updatedQuotes);

        // 2. Create Operation Object
        const newOperation = {
            id: `OP-${String(Date.now()).slice(-4)}`,
            quoteId: quote.id,
            client: quote.client,
            type: quote.type,
            status: 'En Tránsito',
            profit: quote.total - quote.cost,
            date: new Date().toLocaleDateString(),
            origin: quote.origin,
            dest: quote.dest
        };

        // 3. Save to LocalStorage (operations)
        const existingOps = JSON.parse(localStorage.getItem('operations') || '[]');
        const updatedOps = [newOperation, ...existingOps];
        localStorage.setItem('operations', JSON.stringify(updatedOps));

        alert(`Cotización ${quoteId} convertida exitosamente en Operación ${newOperation.id}.`);
        setIsDetailOpen(false);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Aprobada': return 'bg-emerald-500/10 text-emerald-500';
            case 'Pendiente': return 'bg-orange-500/10 text-orange-500';
            case 'Rechazada': return 'bg-red-500/10 text-red-500';
            default: return 'bg-slate-500/10 text-slate-500';
        }
    };

    const getMarginColor = (margin) => {
        if (margin > 25) return 'text-emerald-400';
        if (margin >= 15) return 'text-yellow-400';
        return 'text-red-400';
    };

    const getMarginBadge = (margin) => {
        if (margin > 25) return 'bg-emerald-500/10 text-emerald-500';
        if (margin >= 15) return 'bg-yellow-500/10 text-yellow-500';
        return 'bg-red-500/10 text-red-500';
    };

    return (
        <div className="p-6 space-y-6 min-h-screen bg-[#0B1221] text-white">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Cotizaciones</h1>
                    <p className="text-slate-400">Gestión de rentabilidad y propuestas comerciales</p>
                </div>
                <button
                    onClick={() => setIsNewQuoteOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-sm font-medium shadow-lg shadow-blue-500/20"
                >
                    <Plus size={18} />
                    Nueva Cotización
                </button>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-[#1E293B] border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="p-2 rounded-lg bg-blue-500/10"><FileText size={20} className="text-blue-500" /></div>
                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500">+8%</span>
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Total Cotizaciones</p>
                        <h3 className="text-2xl font-bold mt-1">142</h3>
                    </div>
                </div>
                <div className="p-4 rounded-xl bg-[#1E293B] border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="p-2 rounded-lg bg-emerald-500/10"><TrendingUp size={20} className="text-emerald-500" /></div>
                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500">28.4%</span>
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Margen Promedio</p>
                        <h3 className="text-2xl font-bold mt-1">28.4%</h3>
                    </div>
                </div>
                <div className="p-4 rounded-xl bg-[#1E293B] border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="p-2 rounded-lg bg-orange-500/10"><Clock size={20} className="text-orange-500" /></div>
                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-slate-500/10 text-slate-500">24</span>
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Valor Pendiente</p>
                        <h3 className="text-2xl font-bold mt-1">$42.5k</h3>
                    </div>
                </div>
                <div className="p-4 rounded-xl bg-[#1E293B] border border-white/5 h-32 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockChartData}>
                                <Area type="monotone" dataKey="valor" stroke="#8884d8" fill="#8884d8" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="relative z-10">
                        <p className="text-slate-400 text-sm">Tendencia Mensual</p>
                        <h3 className="text-2xl font-bold mt-1">Ascendente</h3>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Quotes Table */}
                <div className="flex-1 p-6 rounded-xl bg-[#1E293B] border border-white/5">
                    <div className="flex items-center justify-between mb-6">
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Buscar cotización..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-[#0F172A] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
                            <Filter size={20} />
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-slate-400 text-sm border-b border-white/10">
                                    <th className="pb-3 font-medium pl-4">ID / Cliente</th>
                                    <th className="pb-3 font-medium">Tipo</th>
                                    <th className="pb-3 font-medium text-right">Costo Est.</th>
                                    <th className="pb-3 font-medium text-right">Total</th>
                                    <th className="pb-3 font-medium text-right">Profit</th>
                                    <th className="pb-3 font-medium text-center">Margen</th>
                                    <th className="pb-3 font-medium text-center">Estado</th>
                                    <th className="pb-3 font-medium"></th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {filteredQuotes.map((quote) => {
                                    const profit = quote.total - quote.cost;
                                    const margin = (profit / quote.total) * 100;

                                    return (
                                        <tr
                                            key={quote.id}
                                            onClick={() => { setSelectedQuote(quote); setIsDetailOpen(true); }}
                                            className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
                                        >
                                            <td className="py-3 pl-4">
                                                <div className="font-mono text-blue-400 font-medium text-xs">{quote.id}</div>
                                                <div className="font-medium text-white">{quote.client}</div>
                                            </td>
                                            <td className="py-3">
                                                <div className="flex items-center gap-2">
                                                    {quote.type === 'Aéreo' && <Plane size={14} className="text-blue-400" />}
                                                    {quote.type === 'Marítimo' && <Ship size={14} className="text-emerald-400" />}
                                                    {quote.type === 'Terrestre' && <Truck size={14} className="text-orange-400" />}
                                                    <span className="text-xs text-slate-300">{quote.type}</span>
                                                </div>
                                                <div className="text-[10px] text-slate-500 mt-0.5">{quote.origin} ➝ {quote.dest}</div>
                                            </td>
                                            <td className="py-3 text-right text-slate-400">${quote.cost.toFixed(2)}</td>
                                            <td className="py-3 text-right font-medium">${quote.total.toFixed(2)}</td>
                                            <td className={`py-3 text-right font-bold ${profit > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                                ${profit.toFixed(2)}
                                            </td>
                                            <td className="py-3 text-center">
                                                <span className={`px-2 py-0.5 rounded text-xs font-bold ${getMarginBadge(margin)}`}>
                                                    {margin.toFixed(1)}%
                                                </span>
                                            </td>
                                            <td className="py-3 text-center">
                                                <span className={`px-2 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider ${getStatusColor(quote.status)}`}>
                                                    {quote.status}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4 text-right">
                                                <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded">
                                                    <ArrowRight size={16} className="text-slate-400" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Detail Panel Placeholder */}
                {isDetailOpen && selectedQuote && (
                    <div className="w-full lg:w-96 bg-[#1E293B] border border-white/5 rounded-xl p-6 animate-in slide-in-from-right-10">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-lg font-bold">{selectedQuote.id}</h3>
                                <p className="text-xs text-slate-400">Detalles de Cotización</p>
                            </div>
                            <button onClick={() => setIsDetailOpen(false)} className="text-slate-400 hover:text-white">
                                <XCircle size={20} />
                            </button>
                        </div>
                        <div className="p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-lg text-center mb-6">
                            <p className="text-xs text-emerald-400 uppercase tracking-wider font-semibold">Utilidad Neta</p>
                            <p className="text-2xl font-bold text-emerald-300">${(selectedQuote.total - selectedQuote.cost).toFixed(2)}</p>
                        </div>
                        <button
                            onClick={() => handleConvert(selectedQuote.id)}
                            disabled={selectedQuote.status === 'Aprobada'}
                            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all
                                    ${selectedQuote.status === 'Aprobada'
                                    ? 'bg-emerald-600/50 cursor-not-allowed text-emerald-100'
                                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'}`}
                        >
                            {selectedQuote.status === 'Aprobada' ? 'Operación Creada' : 'Convertir en Operación'}
                        </button>
                    </div>
                )}
            </div>

            {/* New Quote Modal */}
            {isNewQuoteOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-lg bg-[#1E293B] border border-white/10 rounded-xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold">Nueva Cotización</h3>
                            <button onClick={() => setIsNewQuoteOpen(false)} className="text-slate-400 hover:text-white">
                                <XCircle size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleCreateQuote} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Cliente</label>
                                <input
                                    type="text"
                                    required
                                    value={newQuote.client}
                                    onChange={(e) => setNewQuote({ ...newQuote, client: e.target.value })}
                                    placeholder="Nombre del cliente o empresa"
                                    className="w-full bg-[#0F172A] border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Tipo de Operación</label>
                                    <select
                                        value={newQuote.type}
                                        onChange={(e) => setNewQuote({ ...newQuote, type: e.target.value })}
                                        className="w-full bg-[#0F172A] border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500"
                                    >
                                        <option value="Aéreo">Aéreo</option>
                                        <option value="Marítimo">Marítimo</option>
                                        <option value="Terrestre">Terrestre</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Estado Inicial</label>
                                    <select
                                        value={newQuote.status}
                                        onChange={(e) => setNewQuote({ ...newQuote, status: e.target.value })}
                                        className="w-full bg-[#0F172A] border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500"
                                    >
                                        <option value="Borrador">Borrador</option>
                                        <option value="Pendiente">Pendiente</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Origen</label>
                                    <input
                                        type="text"
                                        required
                                        value={newQuote.origin}
                                        onChange={(e) => setNewQuote({ ...newQuote, origin: e.target.value })}
                                        placeholder="Ciudad, País"
                                        className="w-full bg-[#0F172A] border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Destino</label>
                                    <input
                                        type="text"
                                        required
                                        value={newQuote.dest}
                                        onChange={(e) => setNewQuote({ ...newQuote, dest: e.target.value })}
                                        placeholder="Ciudad, País"
                                        className="w-full bg-[#0F172A] border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <label className="block text-sm font-medium text-slate-400">Costo Estimado ($)</label>
                                        <div className="group relative">
                                            <AlertCircle size={14} className="text-slate-500 cursor-help" />
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 bg-black border border-white/10 rounded-lg text-[10px] w-32 hidden group-hover:block z-10">
                                                Incluye flete, aduana, manejo, seguros, etc.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative">
                                        <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                        <input
                                            type="number"
                                            value={newQuote.cost}
                                            onChange={(e) => setNewQuote({ ...newQuote, cost: e.target.value })}
                                            placeholder="0.00"
                                            className="w-full bg-[#0F172A] border border-white/10 rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:border-blue-500"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowCostBreakdown(!showCostBreakdown)}
                                        className="text-xs text-blue-400 mt-1 hover:underline flex items-center gap-1"
                                    >
                                        {showCostBreakdown ? 'Ocultar desglose' : 'Ver desglose de costos'}
                                    </button>

                                    {showCostBreakdown && (
                                        <div className="mt-2 p-2 bg-black/20 rounded border border-white/5 space-y-2 text-xs animate-in slide-in-from-top-2">
                                            <div className="flex justify-between"><span className="text-slate-500">Flete Base:</span> <span className="text-slate-300">$0.00</span></div>
                                            <div className="flex justify-between"><span className="text-slate-500">Aduanas:</span> <span className="text-slate-300">$0.00</span></div>
                                            <div className="flex justify-between"><span className="text-slate-500">Seguro:</span> <span className="text-slate-300">$0.00</span></div>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Valor Cotizado ($)</label>
                                    <div className="relative">
                                        <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                        <input
                                            type="number"
                                            required
                                            value={newQuote.total}
                                            onChange={(e) => setNewQuote({ ...newQuote, total: e.target.value })}
                                            placeholder="0.00"
                                            className="w-full bg-[#0F172A] border border-white/10 rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:border-blue-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Cost Warning */}
                            {isHighMargin && (
                                <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-3 text-yellow-500 text-xs">
                                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-bold">Margen inusualmente alto (&gt;50%)</p>
                                        <p className="opacity-80">Por favor verifique que todos los costos operativos estén incluidos correctamente.</p>
                                    </div>
                                </div>
                            )}

                            {/* Live Profit Preview */}
                            <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-slate-400">Utilidad Proyectada</p>
                                    <p className={`font-bold ${projectedProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        ${projectedProfit.toFixed(2)}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-400">Margen</p>
                                    <div className={`px-2 py-0.5 rounded text-xs font-bold ${getMarginBadge(parseFloat(projectedMargin))}`}>
                                        {projectedMargin}%
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsNewQuoteOpen(false)}
                                    className="flex-1 py-3 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-sm font-medium"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors text-sm font-bold shadow-lg shadow-blue-500/20"
                                >
                                    Guardar Cotización
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Quotes;
