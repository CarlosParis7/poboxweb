import React, { useState } from 'react';
import {
    ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Area, AreaChart, PieChart, Pie, Cell
} from 'recharts';
import {
    TrendingUp, TrendingDown, DollarSign, AlertTriangle,
    Calendar, Filter, Download, ArrowUpRight, ArrowDownRight
} from 'lucide-react';


// Mock Data for Executive Dashboard
const financialHistory = [
    { month: 'Ene', income: 45000, cost: 32000, utility: 13000, margin: 28.8 },
    { month: 'Feb', income: 42000, cost: 35000, utility: 7000, margin: 16.6 },
    { month: 'Mar', income: 48000, cost: 33000, utility: 15000, margin: 31.2 },
    { month: 'Abr', income: 52000, cost: 38000, utility: 14000, margin: 26.9 },
    { month: 'May', income: 38000, cost: 34000, utility: 4000, margin: 10.5 }, // Low margin alert
    { month: 'Jun', income: 65000, cost: 42000, utility: 23000, margin: 35.3 },
];

const operationsData = [
    { name: 'Fletes Aéreos', value: 45, color: '#3b82f6' },
    { name: 'Carga Marítima', value: 30, color: '#8b5cf6' },
    { name: 'Servicios Logísticos', value: 25, color: '#10b981' },
];

const alerts = [
    { id: 1, type: 'warning', message: 'Margen de Mayo por debajo del 15%', date: 'Mayo 2024' },
    { id: 2, type: 'critical', message: 'Aumento del 12% en Cuentas por Cobrar', date: 'Junio 2024' },
];

const Reports = () => {
    const [dateRange, setDateRange] = useState('Este Año');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isExporting, setIsExporting] = useState(false);

    // Filter State
    const [filters, setFilters] = useState({
        year: '2024',
        operation: 'Todos',
        month: 'Todos'
    });

    const formatCurrency = (val) => `$${val.toLocaleString()}`;

    // Calculate current KPI values (June)
    const currentMonth = financialHistory[financialHistory.length - 1];
    const prevMonth = financialHistory[financialHistory.length - 2];

    const incomeGrowth = ((currentMonth.income - prevMonth.income) / prevMonth.income) * 100;
    const utilityGrowth = ((currentMonth.utility - prevMonth.utility) / prevMonth.utility) * 100;

    const handleExport = () => {
        setIsExporting(true);
        setTimeout(() => {
            // Generate XML content for Excel 2003+ (SpreadsheetML)
            // This format supports multiple sheets and UTF-8 natively without libraries.

            const createWorksheet = (name, headers, data, mapRow) => {
                const headerRow = `<Row>${headers.map(h => `<Cell><Data ss:Type="String">${h}</Data></Cell>`).join('')}</Row>`;
                const dataRows = data.map(mapRow).join('');
                return `
                <Worksheet ss:Name="${name}">
                    <Table>
                        ${headerRow}
                        ${dataRows}
                    </Table>
                </Worksheet>`;
            };

            const financialSheet = createWorksheet(
                "Finanzas",
                ['Mes', 'Ingresos', 'Costos', 'Utilidad', 'Margen %'],
                financialHistory,
                row => `<Row>
                    <Cell><Data ss:Type="String">${row.month}</Data></Cell>
                    <Cell><Data ss:Type="Number">${row.income}</Data></Cell>
                    <Cell><Data ss:Type="Number">${row.cost}</Data></Cell>
                    <Cell><Data ss:Type="Number">${row.utility}</Data></Cell>
                    <Cell><Data ss:Type="Number">${row.margin}</Data></Cell>
                </Row>`
            );

            const operationsSheet = createWorksheet(
                "Operaciones",
                ['Operación', 'Porcentaje', 'Color'],
                operationsData,
                row => `<Row>
                    <Cell><Data ss:Type="String">${row.name}</Data></Cell> 
                    <Cell><Data ss:Type="Number">${row.value / 100}</Data></Cell>
                    <Cell><Data ss:Type="String">${row.color}</Data></Cell>
                </Row>` // "Fletes Aéreos" will be correctly encoded in UTF-8
            );

            const workbook = `<?xml version="1.0"?>
            <?mso-application progid="Excel.Sheet"?>
            <Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
             xmlns:o="urn:schemas-microsoft-com:office:office"
             xmlns:x="urn:schemas-microsoft-com:office:excel"
             xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
             xmlns:html="http://www.w3.org/TR/REC-html40">
             ${financialSheet}
             ${operationsSheet}
            </Workbook>`;

            const blob = new Blob([workbook], { type: 'application/vnd.ms-excel;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `Reporte_Ejecutivo_${filters.year}.xls`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            setIsExporting(false);
        }, 1500);
    };

    const applyFilters = (newFilters) => {
        setFilters(newFilters);
        setDateRange(newFilters.year === 'Todos' ? 'Todas las Fechas' : `Año ${newFilters.year}`);
        setIsFilterOpen(false);
    };

    return (
        <div className="space-y-8 pb-10 relative">
            {/* Filter Modal Overlay */}
            {isFilterOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)}>
                    <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-6" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Filter size={20} className="text-primary" /> Filtrar Reportes
                            </h3>
                            <button onClick={() => setIsFilterOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Año Fiscal</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['2024', '2023', 'Todos'].map(year => (
                                        <button
                                            key={year}
                                            onClick={() => setFilters({ ...filters, year })}
                                            className={`px-3 py-2 rounded-lg text-sm border transition-all ${filters.year === year
                                                ? 'bg-primary text-white border-primary'
                                                : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'
                                                }`}
                                        >
                                            {year}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Tipo de Operación</label>
                                <select
                                    value={filters.operation}
                                    onChange={(e) => setFilters({ ...filters, operation: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary"
                                >
                                    <option value="Todos">Todas las operaciones</option>
                                    <option value="Aéreo">Carga Aérea</option>
                                    <option value="Marítimo">Carga Marítima</option>
                                    <option value="Logística">Servicios Logísticos</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                            <button
                                onClick={() => setIsFilterOpen(false)}
                                className="px-4 py-2 text-gray-400 hover:text-white text-sm font-medium"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={() => applyFilters(filters)}
                                className="px-6 py-2 bg-primary hover:bg-primary-glow text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 transition-all"
                            >
                                Aplicar Filtros
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Tablero Financiero</h1>
                    <p className="text-text-muted">Visión ejecutiva de rentabilidad y operaciones.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setIsFilterOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-white transition-colors"
                    >
                        <Calendar size={16} /> {dateRange}
                    </button>
                    <button
                        onClick={() => setIsFilterOpen(true)}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm transition-colors ${isFilterOpen
                            ? 'bg-primary/20 border-primary text-primary'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                            }`}
                    >
                        <Filter size={16} /> Filtros
                    </button>
                    <button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-glow text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isExporting ? (
                            <>Converting...</>
                        ) : (
                            <><Download size={16} /> Exportar</>
                        )}
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Utility Card */}
                <div className="glass-card p-6 rounded-2xl border-l-4 border-l-green-500">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-text-muted text-sm font-medium uppercase tracking-wider">Utilidad Neta (Jun)</p>
                            <h3 className="text-3xl font-bold text-white mt-1">{formatCurrency(currentMonth.utility)}</h3>
                        </div>
                        <div className={`p-2 rounded-lg ${utilityGrowth >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                            {utilityGrowth >= 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <span className={`font-bold ${utilityGrowth >= 0 ? 'text-green-500' : 'text-red-500'} flex items-center`}>
                            {utilityGrowth >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                            {Math.abs(utilityGrowth).toFixed(1)}%
                        </span>
                        <span className="text-text-muted">vs mes anterior</span>
                    </div>
                </div>

                {/* Margin Card */}
                <div className="glass-card p-6 rounded-2xl border-l-4 border-l-blue-500">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-text-muted text-sm font-medium uppercase tracking-wider">Margen Promedio</p>
                            <h3 className="text-3xl font-bold text-white mt-1">{currentMonth.margin}%</h3>
                        </div>
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                            <DollarSign size={24} />
                        </div>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-blue-500 h-full rounded-full" style={{ width: `${currentMonth.margin}%` }}></div>
                    </div>
                    <p className="text-xs text-text-muted mt-2">Objetivo mensual: &gt;25%</p>
                </div>

                {/* AR Card (Alert Focus) */}
                <div className="glass-card p-6 rounded-2xl border-l-4 border-l-orange-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div>
                            <p className="text-range-200 text-sm font-medium text-text-muted uppercase tracking-wider">Cuentas por Cobrar</p>
                            <h3 className="text-3xl font-bold text-white mt-1">$4,250</h3>
                        </div>
                        <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                            <AlertTriangle size={24} />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm relative z-10">
                        <span className="font-bold text-red-500 flex items-center">
                            <ArrowUpRight size={16} />
                            12.5%
                        </span>
                        <span className="text-text-muted">vs mes anterior</span>
                    </div>
                </div>
            </div>

            {/* Main Chart Area */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Financial Overview Chart */}
                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-6">Ingresos vs Costos vs Utilidad</h3>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={financialHistory}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                                    formatter={(value) => formatCurrency(value)}
                                />
                                <Area type="monotone" dataKey="income" fill="url(#colorIncome)" stroke="#3b82f6" strokeWidth={2} name="Ingresos" />
                                <Bar dataKey="cost" barSize={20} fill="#ef4444" radius={[4, 4, 0, 0]} name="Costos" opacity={0.8} />
                                <Line type="monotone" dataKey="utility" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} name="Utilidad" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Operations & Alerts */}
                <div className="space-y-6">
                    {/* Operations Breakdown */}
                    <div className="glass-card p-6 rounded-2xl h-[220px]">
                        <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">Ingresos por Operación</h3>
                        <div className="flex items-center h-[140px]">
                            <ResponsiveContainer width="50%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={operationsData}
                                        innerRadius={40}
                                        outerRadius={60}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {operationsData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="w-1/2 space-y-2 text-sm">
                                {operationsData.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                        <span className="text-text-muted">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Alerts System */}
                    <div className="glass-card p-6 rounded-2xl h-[230px] overflow-y-auto custom-scrollbar">
                        <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wide flex items-center gap-2">
                            Alertas Financieras
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                        </h3>
                        <div className="space-y-3">
                            {alerts.map((alert) => (
                                <div key={alert.id} className={`p-3 rounded-lg border flex gap-3 ${alert.type === 'critical'
                                    ? 'bg-red-500/10 border-red-500/20'
                                    : 'bg-yellow-500/10 border-yellow-500/20'
                                    }`}>
                                    <div className={`mt-0.5 ${alert.type === 'critical' ? 'text-red-500' : 'text-yellow-500'}`}>
                                        <AlertTriangle size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white leading-tight">{alert.message}</p>
                                        <p className="text-xs text-white/50 mt-1">{alert.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
