import React, { useState, useEffect, useMemo } from 'react';
import {
    LayoutDashboard,
    TrendingUp,
    Ship,
    Plane,
    Truck,
    DollarSign,
    Calendar,
    Filter,
    Download,
    Plus,
    X,
    Clock,
    ChevronRight,
    Save,
    Loader2,
    MapPin,
    CheckCircle,
    FileText,
    ArrowRight,
    Anchor,
    MessageCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { downloadExcel } from '../../utils/excel_utils';
import WhatsAppPreviewModal from '../../components/WhatsAppPreviewModal';

// KPIs are now computed dynamically — see useMemo in <OperationsProfit>

const mockChartData = [
    { name: 'Ene', aereo: 4000, maritimo: 2400, terrestre: 2400 },
    { name: 'Feb', aereo: 3000, maritimo: 1398, terrestre: 2210 },
    { name: 'Mar', aereo: 2000, maritimo: 9800, terrestre: 2290 },
    { name: 'Abr', aereo: 2780, maritimo: 3908, terrestre: 2000 },
    { name: 'May', aereo: 1890, maritimo: 4800, terrestre: 2181 },
    { name: 'Jun', aereo: 2390, maritimo: 3800, terrestre: 2500 },
    { name: 'Jul', aereo: 3490, maritimo: 4300, terrestre: 2100 },
];

// Advanced Status System (Fase 3)
const STATUS_CONFIG = {
    borrador: { label: 'Borrador', color: 'bg-slate-500/10 text-slate-400 border-slate-500/20' },
    confirmada: { label: 'Confirmada', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    en_transito: { label: 'En Tránsito', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
    no_zarpo: { label: 'No Zarpó', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
    retrasada: { label: 'Retrasada', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
    finalizada: { label: 'Finalizada', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    cancelada: { label: 'Cancelada', color: 'bg-red-900/20 text-red-500 border-red-900/30' },
};

const STATUS_FLOW = ['borrador', 'confirmada', 'en_transito', 'finalizada'];

const defaultOperations = [
    {
        id: 'OP-0001', company_id: 'company-001', client: 'Gómez Importaciones S.A.', type: 'Marítimo',
        status: 'en_transito', profit: 1240, quotation_id: 'COT-001',
        origin: 'Miami, FL', destination: 'Panamá', created_at: '2024-01-15',
        logs: [
            { old_status: null, new_status: 'borrador', changed_by: 'Admin', changed_at: '2024-01-10 09:00' },
            { old_status: 'borrador', new_status: 'confirmada', changed_by: 'Admin', changed_at: '2024-01-12 11:30' },
            { old_status: 'confirmada', new_status: 'en_transito', changed_by: 'Sistema', changed_at: '2024-01-15 08:00' },
        ]
    },
    {
        id: 'OP-0002', company_id: 'company-001', client: 'Tech Solutions Inc.', type: 'Aéreo',
        status: 'finalizada', profit: 850, quotation_id: null,
        origin: 'Miami, FL', destination: 'PTY', created_at: '2024-01-10',
        logs: [
            { old_status: null, new_status: 'borrador', changed_by: 'Admin', changed_at: '2024-01-08 10:00' },
            { old_status: 'borrador', new_status: 'confirmada', changed_by: 'Admin', changed_at: '2024-01-09 09:00' },
            { old_status: 'confirmada', new_status: 'en_transito', changed_by: 'Sistema', changed_at: '2024-01-10 07:00' },
            { old_status: 'en_transito', new_status: 'finalizada', changed_by: 'Admin', changed_at: '2024-01-12 14:00' },
        ]
    },
    {
        id: 'OP-0003', company_id: 'company-001', client: 'Moda Global', type: 'Marítimo',
        status: 'retrasada', profit: 3200, quotation_id: 'COT-003',
        origin: 'Shanghai', destination: 'Panamá', created_at: '2024-01-08',
        logs: [
            { old_status: null, new_status: 'borrador', changed_by: 'Admin', changed_at: '2024-01-05 09:00' },
            { old_status: 'borrador', new_status: 'confirmada', changed_by: 'Admin', changed_at: '2024-01-06 10:00' },
            { old_status: 'confirmada', new_status: 'en_transito', changed_by: 'Sistema', changed_at: '2024-01-08 06:00' },
            { old_status: 'en_transito', new_status: 'retrasada', changed_by: 'Admin', changed_at: '2024-01-15 11:00' },
        ]
    },
    {
        id: 'OP-0004', company_id: 'company-001', client: 'ElectroFast', type: 'Terrestre',
        status: 'finalizada', profit: 450, quotation_id: null,
        origin: 'Colón', destination: 'Ciudad de Panamá', created_at: '2024-01-05',
        logs: [
            { old_status: null, new_status: 'borrador', changed_by: 'Admin', changed_at: '2024-01-03 08:00' },
            { old_status: 'borrador', new_status: 'finalizada', changed_by: 'Admin', changed_at: '2024-01-05 17:00' },
        ]
    },
    {
        id: 'OP-0005', company_id: 'company-001', client: 'Gourmet Foods', type: 'Aéreo',
        status: 'confirmada', profit: 1100, quotation_id: 'COT-005',
        origin: 'MIA', destination: 'PTY', created_at: '2024-01-20',
        logs: [
            { old_status: null, new_status: 'borrador', changed_by: 'Admin', changed_at: '2024-01-18 09:00' },
            { old_status: 'borrador', new_status: 'confirmada', changed_by: 'Admin', changed_at: '2024-01-20 10:30' },
        ]
    },
];

// ─── Create Direct Operation Modal ───────────────────────────────────────────
const CreateOperationModal = ({ isOpen, onClose, onSave }) => {
    const [form, setForm] = useState({ quotation_id: '', client: '', type: 'Marítimo', origin: '', destination: '', profit: '', notes: '' });
    const [isSaving, setIsSaving] = useState(false);

    if (!isOpen) return null;
    const change = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    const inputCls = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm';
    const labelCls = 'block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5';

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            const newOp = {
                ...form,
                id: `OP-${String(Date.now()).slice(-4)}`,
                company_id: 'company-001',
                profit: parseFloat(form.profit) || 0,
                status: 'borrador',
                created_at: new Date().toISOString().split('T')[0],
                logs: [{ old_status: null, new_status: 'borrador', changed_by: 'Admin', changed_at: new Date().toLocaleString() }],
            };
            onSave(newOp);
            setIsSaving(false);
            onClose();
        }, 600);
    };

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative z-[1001] w-full max-w-lg bg-[#0B1220] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><TrendingUp size={20} /></div>
                    <div>
                        <h2 className="text-lg font-bold text-white">Crear Operación Directa</h2>
                        <p className="text-xs text-text-muted">Sin cotización previa requerida</p>
                    </div>
                    <button onClick={onClose} className="ml-auto p-2 text-text-muted hover:text-white hover:bg-white/5 rounded-lg"><X size={18} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className={labelCls}>N° Cotización (opcional)</label>
                        <input name="quotation_id" value={form.quotation_id} onChange={change} placeholder="COT-001 (dejar vacío si es directa)" className={inputCls} />
                        <p className="text-xs text-text-muted mt-1">Si existe, los datos se precargarán automáticamente en el futuro.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className={labelCls}>Cliente</label>
                            <input name="client" value={form.client} onChange={change} required placeholder="Nombre del cliente" className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>Tipo de Carga</label>
                            <select name="type" value={form.type} onChange={change} className={inputCls + ' cursor-pointer'}>
                                <option className="bg-[#0B1220]">Marítimo</option>
                                <option className="bg-[#0B1220]">Aéreo</option>
                                <option className="bg-[#0B1220]">Terrestre</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelCls}>Profit Estimado ($)</label>
                            <input name="profit" type="number" value={form.profit} onChange={change} placeholder="0.00" className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>Origen</label>
                            <input name="origin" value={form.origin} onChange={change} placeholder="Miami, FL" className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>Destino</label>
                            <input name="destination" value={form.destination} onChange={change} placeholder="Ciudad de Panamá" className={inputCls} />
                        </div>
                        <div className="col-span-2">
                            <label className={labelCls}>Notas</label>
                            <textarea name="notes" value={form.notes} onChange={change} rows={2} className={inputCls + ' resize-none'} />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 text-sm text-text-muted hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-colors">Cancelar</button>
                        <button type="submit" disabled={isSaving} className="flex-1 py-2.5 text-sm font-bold bg-primary hover:bg-primary-glow text-white rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                            {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Crear Operación
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// ─── Tracking Steps For Stepper ─────────────────────────────────────────────
const TRACKING_STEPS = [
    { key: 'borrador', label: 'Cotizada', icon: FileText },
    { key: 'confirmada', label: 'Confirmada', icon: CheckCircle },
    { key: 'en_transito', label: 'En Tránsito', icon: Ship },
    { key: 'retrasada', label: 'Aduanas', icon: Anchor },
    { key: 'finalizada', label: 'Entregado', icon: MapPin },
];

const getStepIndex = (status) => {
    if (status === 'cancelada' || status === 'no_zarpo') return -1;
    const idx = TRACKING_STEPS.findIndex(s => s.key === status);
    return idx >= 0 ? idx : 0;
};

// ─── Status Timeline Panel (Enhanced) ──────────────────────────────────────────
const TimelinePanel = ({ operation, onClose, onStatusChange }) => {
    const [activeTab, setActiveTab] = useState('tracking');
    const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

    // Load linked documents — must be before early return (Rules of Hooks)
    const linkedDocs = useMemo(() => {
        if (!operation) return [];
        try {
            const allDocs = JSON.parse(localStorage.getItem('documents') || '[]');
            return allDocs.filter(d => d.operation_id === operation.id);
        } catch { return []; }
    }, [operation?.id]);

    if (!operation) return null;
    const statusCfg = STATUS_CONFIG[operation.status];
    const currentStep = getStepIndex(operation.status);

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md h-full bg-[#080e1a] border-l border-white/10 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                {/* Header */}
                <div className="p-6 border-b border-white/5">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="font-bold text-white text-lg">Seguimiento</h2>
                        <div className="flex gap-2">
                            <button onClick={() => setIsWhatsAppModalOpen(true)} className="flex items-center gap-2 p-1.5 px-3 text-emerald-400 hover:text-white hover:bg-emerald-500/20 bg-emerald-500/10 rounded-lg transition-colors group">
                                <MessageCircle size={16} /> <span className="text-xs font-bold text-emerald-500 group-hover:text-emerald-400">Simular WS</span>
                            </button>
                            <button onClick={onClose} className="p-1.5 text-text-muted hover:text-white hover:bg-white/5 rounded-lg"><X size={18} /></button>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div>
                            <p className="font-mono text-sm text-text-muted">{operation.id}</p>
                            <p className="text-white text-sm font-medium mt-0.5">{operation.client}</p>
                        </div>
                        <div className={`ml-auto inline-flex px-3 py-1 rounded-full text-xs font-bold border ${statusCfg?.color}`}>
                            {statusCfg?.label}
                        </div>
                    </div>

                    {/* Route Display */}
                    {(operation.origin || operation.dest || operation.destination) && (
                        <div className="mt-4 flex items-center gap-2 text-sm bg-white/5 rounded-xl p-3 border border-white/5">
                            <MapPin size={14} className="text-blue-400 shrink-0" />
                            <span className="text-white font-medium">{operation.origin || '—'}</span>
                            <ArrowRight size={14} className="text-text-muted shrink-0" />
                            <MapPin size={14} className="text-emerald-400 shrink-0" />
                            <span className="text-white font-medium">{operation.dest || operation.destination || '—'}</span>
                        </div>
                    )}
                </div>

                {/* Visual Tracking Stepper */}
                <div className="px-6 py-5 border-b border-white/5">
                    <div className="flex items-center justify-between relative">
                        {/* Background line */}
                        <div className="absolute top-4 left-4 right-4 h-0.5 bg-white/10" />
                        {/* Progress line */}
                        <div
                            className="absolute top-4 left-4 h-0.5 bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-700"
                            style={{ width: currentStep >= 0 ? `${(currentStep / (TRACKING_STEPS.length - 1)) * 100}%` : '0%', maxWidth: 'calc(100% - 32px)' }}
                        />
                        {TRACKING_STEPS.map((step, i) => {
                            const isCompleted = currentStep >= i;
                            const isCurrent = currentStep === i;
                            const StepIcon = step.icon;
                            return (
                                <div key={step.key} className="relative flex flex-col items-center z-10" style={{ width: '20%' }}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${isCurrent ? 'bg-primary border-primary shadow-[0_0_12px_rgba(47,123,255,0.6)] scale-110' :
                                        isCompleted ? 'bg-emerald-500 border-emerald-500' :
                                            'bg-[#1E293B] border-white/20'
                                        }`}>
                                        {isCompleted && !isCurrent ? <CheckCircle size={14} className="text-white" /> : <StepIcon size={14} className={isCurrent ? 'text-white' : 'text-slate-500'} />}
                                    </div>
                                    <span className={`text-[10px] mt-1.5 font-medium text-center leading-tight ${isCurrent ? 'text-primary' : isCompleted ? 'text-emerald-400' : 'text-slate-500'}`}>
                                        {step.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/5">
                    {[{ key: 'tracking', label: 'Historial' }, { key: 'docs', label: `Documentos (${linkedDocs.length})` }].map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === tab.key ? 'text-primary border-b-2 border-primary' : 'text-text-muted hover:text-white'}`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {activeTab === 'tracking' ? (
                        <div className="relative pl-4">
                            <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-white/10" />
                            {(operation.logs || []).map((log, i) => {
                                const toStatus = STATUS_CONFIG[log.new_status];
                                return (
                                    <div key={i} className="relative mb-6 pl-6">
                                        <div className="absolute left-0 top-1 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-primary border-2 border-[#080e1a] shadow-[0_0_10px_rgba(47,123,255,0.5)]" />
                                        <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                                            <div className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold border mb-1 ${toStatus?.color}`}>{toStatus?.label || log.new_status}</div>
                                            <p className="text-xs text-text-muted">{log.changed_at}</p>
                                            <p className="text-xs text-gray-400 mt-1">Por: <span className="text-white">{log.changed_by}</span></p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {linkedDocs.length === 0 ? (
                                <div className="text-center py-8">
                                    <FileText size={24} className="mx-auto mb-2 text-text-muted opacity-40" />
                                    <p className="text-sm text-text-muted">No hay documentos vinculados</p>
                                    <p className="text-xs text-slate-600 mt-1">Genera un documento desde el módulo Documentos usando el ID {operation.id}</p>
                                </div>
                            ) : (
                                linkedDocs.map(doc => (
                                    <div key={doc.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                                        <div className="p-2 bg-blue-500/10 rounded-lg"><FileText size={16} className="text-blue-400" /></div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-white font-mono truncate">{doc.document_number}</p>
                                            <p className="text-xs text-text-muted">{doc.type} · {doc.created_at}</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Generate Invoice — only for finalized operations */}
                {operation.status === 'finalizada' && (() => {
                    const existingInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
                    const hasInvoice = existingInvoices.some(inv => inv.operation_id === operation.id);
                    return (
                        <div className="px-4 pt-4 border-t border-white/5">
                            {hasInvoice ? (
                                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                    <CheckCircle size={16} className="text-emerald-500" />
                                    <span className="text-xs font-medium text-emerald-400">Factura generada para esta operación</span>
                                </div>
                            ) : (
                                <button
                                    onClick={() => {
                                        const invoiceId = `INV-${String(Date.now()).slice(-4)}`;
                                        const newInvoice = {
                                            id: invoiceId,
                                            operation_id: operation.id,
                                            client: operation.client,
                                            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                                            amount: `$${Number(operation.profit).toLocaleString()}`,
                                            status: 'Pendiente'
                                        };
                                        const all = JSON.parse(localStorage.getItem('invoices') || '[]');
                                        localStorage.setItem('invoices', JSON.stringify([newInvoice, ...all]));
                                        window.dispatchEvent(new Event('invoice-created'));
                                        alert(`✅ Factura ${invoiceId} creada por $${Number(operation.profit).toLocaleString()} para ${operation.client}`);
                                    }}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-sm font-bold transition-all shadow-lg shadow-emerald-500/20"
                                >
                                    <DollarSign size={16} />
                                    Generar Factura
                                </button>
                            )}
                        </div>
                    );
                })()}

                {/* Change Status */}
                <div className="p-4 border-t border-white/5">
                    <p className="text-xs text-text-muted mb-2 uppercase tracking-wider font-semibold">Cambiar estado</p>
                    <div className="grid grid-cols-2 gap-2">
                        {Object.entries(STATUS_CONFIG).map(([key, { label, color }]) => (
                            <button
                                key={key}
                                onClick={() => onStatusChange(operation.id, key)}
                                disabled={operation.status === key}
                                className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-all disabled:opacity-40 disabled:cursor-not-allowed ${color} hover:opacity-80`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <WhatsAppPreviewModal
                isOpen={isWhatsAppModalOpen}
                onClose={() => setIsWhatsAppModalOpen(false)}
                operation={operation}
            />
        </div>
    );
};

const OperationsProfit = () => {
    const [operations, setOperations] = useState([]);
    const [showFilters, setShowFilters] = useState(false);
    const [filterType, setFilterType] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedOp, setSelectedOp] = useState(null);

    useEffect(() => {
        const savedOps = JSON.parse(localStorage.getItem('operations') || '[]');
        setOperations(savedOps.length > 0 ? savedOps : defaultOperations);
    }, []);

    // ── Dynamic KPIs ──────────────────────────────────────────────────────────
    const computedKPIs = useMemo(() => {
        const totalProfit = operations.reduce((s, o) => s + (Number(o.profit) || 0), 0);
        const totalRevenue = operations.reduce((s, o) => s + Math.max(Number(o.profit) || 0, 0), 0);
        const activeOps = operations.filter(o => !['finalizada', 'cancelada'].includes(o.status)).length;
        const avgMargin = operations.length > 0 ? (totalProfit / (totalRevenue || 1) * 100).toFixed(1) : '0.0';
        return [
            { title: 'Ingresos Totales', value: `$${totalRevenue.toLocaleString()}`, change: `+${operations.length}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
            { title: 'Profit Neto', value: `$${totalProfit.toLocaleString()}`, change: totalProfit >= 0 ? '+' : '', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10' },
            { title: 'Margen Promedio', value: `${avgMargin}%`, change: `${operations.length} ops`, icon: LayoutDashboard, color: 'text-purple-500', bg: 'bg-purple-500/10' },
            { title: 'Operaciones Activas', value: `${activeOps}`, change: `de ${operations.length}`, icon: Ship, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        ];
    }, [operations]);

    // ── Dynamic Breakdown per Type ────────────────────────────────────────────
    const typeBreakdown = useMemo(() => {
        const types = [
            { key: 'Aéreo', icon: Plane, colorIcon: 'text-blue-500', colorBg: 'bg-blue-500/10', colorVal: 'text-blue-400' },
            { key: 'Marítimo', icon: Ship, colorIcon: 'text-emerald-500', colorBg: 'bg-emerald-500/10', colorVal: 'text-emerald-400' },
            { key: 'Terrestre', icon: Truck, colorIcon: 'text-orange-500', colorBg: 'bg-orange-500/10', colorVal: 'text-orange-400' },
        ];
        return types.map(t => {
            const ops = operations.filter(o => o.type === t.key);
            const profit = ops.reduce((s, o) => s + (Number(o.profit) || 0), 0);
            return { ...t, count: ops.length, profit };
        });
    }, [operations]);

    const filteredOperations = operations.filter(op => {
        const matchType = filterType === 'all' || op.type === filterType;
        const matchStatus = filterStatus === 'all' || op.status === filterStatus;
        return matchType && matchStatus;
    });

    const handleDownloadReport = async () => {
        // Prepare data for Excel
        const dataToExport = filteredOperations.map(op => ({
            id: op.id,
            cliente: op.client,
            tipo: op.type,
            estado: op.status,
            profit: op.profit
        }));

        await downloadExcel(dataToExport, `reporte_operaciones_${new Date().getFullYear()}.xlsx`);
    };

    const handleCreateOperation = (newOp) => {
        const updated = [newOp, ...operations];
        setOperations(updated);
        localStorage.setItem('operations', JSON.stringify(updated));
    };

    const handleStatusChange = (opId, newStatus) => {
        setOperations(prev => {
            const updated = prev.map(op => {
                if (op.id !== opId) return op;
                const log = { old_status: op.status, new_status: newStatus, changed_by: 'Admin', changed_at: new Date().toLocaleString() };
                const updatedOp = { ...op, status: newStatus, logs: [...(op.logs || []), log] };
                if (selectedOp?.id === opId) setSelectedOp(updatedOp);
                return updatedOp;
            });
            localStorage.setItem('operations', JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Operaciones & Profit</h1>
                    <p className="text-text-muted text-sm">Centro financiero y control de operaciones logísticas</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-white/10 transition-all ${showFilters ? 'bg-primary text-white border-primary/50' : 'bg-white/5 text-text-muted hover:text-white hover:bg-white/10'}`}
                    >
                        <Filter size={16} /> Filtros
                    </button>
                    <button
                        onClick={handleDownloadReport}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-sm font-medium transition-all"
                    >
                        <Download size={16} /> Reporte
                    </button>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-5 py-2 rounded-full font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105"
                    >
                        <Plus size={18} /> Crear Operación Directa
                    </button>
                </div>
            </div>

            {/* Filter Panel */}
            {showFilters && (
                <div className="p-4 rounded-xl glass-card border border-white/5 animate-in fade-in slide-in-from-top-2">
                    <div className="flex flex-wrap gap-4 items-end">
                        <div className="space-y-1">
                            <label className="text-xs text-text-muted uppercase font-semibold">Tipo de Transporte</label>
                            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary w-40 block">
                                <option value="all" className="bg-[#0B1220]">Todos</option>
                                <option value="Aéreo" className="bg-[#0B1220]">Aéreo</option>
                                <option value="Marítimo" className="bg-[#0B1220]">Marítimo</option>
                                <option value="Terrestre" className="bg-[#0B1220]">Terrestre</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-text-muted uppercase font-semibold">Estado</label>
                            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary w-44 block">
                                <option value="all" className="bg-[#0B1220]">Todos</option>
                                {Object.entries(STATUS_CONFIG).map(([val, { label }]) => (
                                    <option key={val} value={val} className="bg-[#0B1220]">{label}</option>
                                ))}
                            </select>
                        </div>
                        <button onClick={() => { setFilterType('all'); setFilterStatus('all'); }} className="px-3 py-2 text-xs text-text-muted hover:text-white underline">
                            Limpiar filtros
                        </button>
                    </div>
                </div>
            )}

            {/* KPI Grid — Dynamic */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {computedKPIs.map((kpi, index) => (
                    <div key={index} className="p-4 rounded-xl bg-[#1E293B] border border-white/5 space-y-3">
                        <div className="flex items-center justify-between">
                            <div className={`p-2 rounded-lg ${kpi.bg}`}>
                                <kpi.icon size={20} className={kpi.color} />
                            </div>
                            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500">
                                {kpi.change}
                            </span>
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">{kpi.title}</p>
                            <h3 className="text-2xl font-bold mt-1">{kpi.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-xl bg-[#1E293B] border border-white/5">
                    <h3 className="text-lg font-semibold mb-6">Profit Mensual por Tipo de Operación</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockChartData}>
                                <defs>
                                    <linearGradient id="colorAereo" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorMaritimo" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="name" stroke="#94A3B8" axisLine={false} tickLine={false} tickMargin={10} />
                                <YAxis stroke="#94A3B8" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} tickMargin={10} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155' }}
                                    itemStyle={{ color: '#E2E8F0' }}
                                />
                                <Area type="monotone" dataKey="aereo" stackId="1" stroke="#3B82F6" fill="url(#colorAereo)" />
                                <Area type="monotone" dataKey="maritimo" stackId="1" stroke="#10B981" fill="url(#colorMaritimo)" />
                                <Area type="monotone" dataKey="terrestre" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Info / Quick Stats Panel — Dynamic */}
                <div className="p-6 rounded-xl bg-[#1E293B] border border-white/5 space-y-6">
                    <h3 className="text-lg font-semibold">Desglose Operativo</h3>
                    <div className="space-y-4">
                        {typeBreakdown.map(tb => (
                            <div key={tb.key} className="flex items-center justify-between p-3 rounded-lg bg-[#0F172A]/50">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 ${tb.colorBg} rounded-lg`}><tb.icon size={18} className={tb.colorIcon} /></div>
                                    <div>
                                        <p className="font-medium">{tb.key}</p>
                                        <p className="text-xs text-slate-400">{tb.count} Operaciones</p>
                                    </div>
                                </div>
                                <span className={`font-bold ${tb.colorVal}`}>${tb.profit >= 1000 ? (tb.profit / 1000).toFixed(1) + 'k' : tb.profit.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Operations Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Últimas Operaciones</h3>
                    <span className="text-xs text-text-muted">{filteredOperations.length} operaciones</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-text-muted text-xs uppercase tracking-wider border-b border-white/5 bg-white/[0.02]">
                                <th className="py-3 px-5 font-semibold">ID</th>
                                <th className="py-3 px-5 font-semibold">Cliente</th>
                                <th className="py-3 px-5 font-semibold">Tipo</th>
                                <th className="py-3 px-5 font-semibold">Estado</th>
                                <th className="py-3 px-5 font-semibold text-right">Profit</th>
                                <th className="py-3 px-5 font-semibold text-right">Historial</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-sm">
                            {filteredOperations.map((op) => {
                                const statusCfg = STATUS_CONFIG[op.status] || { label: op.status, color: 'bg-slate-500/10 text-slate-400 border-slate-500/20' };
                                return (
                                    <tr key={op.id} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="py-4 px-5 font-mono text-sm text-white">{op.id}</td>
                                        <td className="py-4 px-5 text-gray-300">{op.client}</td>
                                        <td className="py-4 px-5">
                                            <span className="flex items-center gap-2 text-gray-300">
                                                {op.type === 'Aéreo' && <Plane size={14} className="text-blue-400" />}
                                                {op.type === 'Marítimo' && <Ship size={14} className="text-emerald-400" />}
                                                {op.type === 'Terrestre' && <Truck size={14} className="text-orange-400" />}
                                                {op.type}
                                            </span>
                                        </td>
                                        <td className="py-4 px-5">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${statusCfg.color}`}>
                                                {statusCfg.label}
                                            </span>
                                        </td>
                                        <td className={`py-4 px-5 text-right font-bold ${op.profit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                            ${Number(op.profit).toLocaleString()}
                                        </td>
                                        <td className="py-4 px-5 text-right">
                                            <button
                                                onClick={() => setSelectedOp(op)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-primary border border-primary/20 hover:bg-primary/10 rounded-lg transition-colors"
                                            >
                                                <Clock size={12} /> Historial
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <CreateOperationModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onSave={handleCreateOperation} />
            <TimelinePanel operation={selectedOp} onClose={() => setSelectedOp(null)} onStatusChange={handleStatusChange} />
        </div>

    );
};

export default OperationsProfit;
