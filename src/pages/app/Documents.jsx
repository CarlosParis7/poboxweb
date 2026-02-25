import React, { useState, useEffect } from 'react';
import { FolderOpen, Plus, Download, FileText, Ship, Plane, Package, Search, ChevronDown, Eye } from 'lucide-react';
import { generateLogisticsDocument } from '../../utils/documentGenerator';


const DOC_TYPES = {
    HBL: { label: 'HBL', desc: 'House Bill of Lading', icon: Ship, color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    MBL: { label: 'MBL', desc: 'Master Bill of Lading', icon: Ship, color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
    AWB: { label: 'AWB', desc: 'Air Waybill', icon: Plane, color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    HAWB: { label: 'HAWB', desc: 'House Air Waybill', icon: Plane, color: 'bg-violet-500/10 text-violet-400 border-violet-500/20' },
    PREFAC: { label: 'Prefactura', desc: 'Documento Interno', icon: FileText, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
};

const MOCK_DOCUMENTS = [
    { id: 'DOC-001', company_id: 'company-001', operation_id: 'OP-2024-001', type: 'HBL', document_number: 'HBL-240001', client: 'Tech Solutions Inc', created_at: '2024-01-15' },
    { id: 'DOC-002', company_id: 'company-001', operation_id: 'OP-2024-002', type: 'AWB', document_number: 'AWB-240002', client: 'Importadora Global', created_at: '2024-01-18' },
    { id: 'DOC-003', company_id: 'company-001', operation_id: 'OP-2024-001', type: 'PREFAC', document_number: 'PREFAC-240003', client: 'Tech Solutions Inc', created_at: '2024-01-20' },
    { id: 'DOC-004', company_id: 'company-001', operation_id: 'OP-2024-003', type: 'MBL', document_number: 'MBL-240004', client: 'MegaCorp SAS', created_at: '2024-02-01' },
];

const GenerateModal = ({ isOpen, onClose, onGenerate }) => {
    const [form, setForm] = useState({ type: 'HBL', operation_id: 'OP-2024-001', client: 'Tech Solutions Inc', origin: 'Miami, FL', destination: 'Ciudad de Panamá', description: 'Mercancía General', weight: '250 kg', containers: '1x20\'', notes: '' });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const doc = {
            id: `DOC-${String(Date.now()).slice(-4)}`,
            company_id: 'company-001',
            ...form,
            document_number: `${form.type}-${String(Date.now()).slice(-6)}`,
            created_at: new Date().toISOString().split('T')[0],
        };
        generateLogisticsDocument(doc);
        onGenerate(doc);
        onClose();
    };

    const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm transition-all";
    const labelClass = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5";

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 overflow-y-auto">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative z-[1001] w-full max-w-lg bg-[#0B1220] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200 my-8">
                <h2 className="text-lg font-bold text-white mb-1 flex items-center gap-2"><FileText size={20} className="text-primary" /> Generar Documento</h2>
                <p className="text-xs text-text-muted mb-6">El documento se generará y descargará como PDF.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Tipo de Documento</label>
                            <select value={form.type} onChange={(e) => setForm(p => ({ ...p, type: e.target.value }))} className={inputClass + " cursor-pointer"}>
                                {Object.entries(DOC_TYPES).map(([val, { label, desc }]) => <option key={val} value={val} className="bg-[#0B1220]">{label} — {desc}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>Operación ID</label>
                            <input value={form.operation_id} onChange={(e) => setForm(p => ({ ...p, operation_id: e.target.value }))} placeholder="OP-2024-001" className={inputClass} />
                        </div>
                        <div className="col-span-2">
                            <label className={labelClass}>Cliente / Consignatario</label>
                            <input value={form.client} onChange={(e) => setForm(p => ({ ...p, client: e.target.value }))} placeholder="Nombre del cliente" className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Puerto de Origen</label>
                            <input value={form.origin} onChange={(e) => setForm(p => ({ ...p, origin: e.target.value }))} placeholder="Miami, FL" className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Puerto de Destino</label>
                            <input value={form.destination} onChange={(e) => setForm(p => ({ ...p, destination: e.target.value }))} placeholder="Ciudad de Panamá" className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Descripción Mercancía</label>
                            <input value={form.description} onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))} className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Peso / Contenedor</label>
                            <input value={form.weight} onChange={(e) => setForm(p => ({ ...p, weight: e.target.value }))} placeholder="250 kg" className={inputClass} />
                        </div>
                        <div className="col-span-2">
                            <label className={labelClass}>Notas Adicionales</label>
                            <textarea value={form.notes} onChange={(e) => setForm(p => ({ ...p, notes: e.target.value }))} rows={2} className={inputClass + " resize-none"} />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 text-sm text-text-muted hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-colors">Cancelar</button>
                        <button type="submit" className="flex-1 py-2.5 text-sm font-bold bg-primary hover:bg-primary-glow text-white rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                            <Download size={16} /> Generar y Descargar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Documents = () => {
    const [documents, setDocuments] = useState(() => {
        const saved = localStorage.getItem('documents');
        return saved ? JSON.parse(saved) : MOCK_DOCUMENTS;
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('Todos');

    // Persist to localStorage
    useEffect(() => {
        localStorage.setItem('documents', JSON.stringify(documents));
    }, [documents]);

    const filtered = documents.filter(d => {
        const matchSearch = d.document_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.operation_id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchType = filterType === 'Todos' || d.type === filterType;
        return matchSearch && matchType;
    });

    const handleGenerate = (doc) => {
        setDocuments(prev => [doc, ...prev]);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Documentos</h1>
                    <p className="text-text-muted text-sm">{documents.length} documentos generados</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105"
                >
                    <Plus size={18} /> Generar Documento
                </button>
            </div>

            {/* Type Pills */}
            <div className="flex gap-2 flex-wrap">
                {['Todos', ...Object.keys(DOC_TYPES)].map(type => (
                    <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filterType === type ? 'bg-primary text-white' : 'bg-white/5 text-text-muted hover:bg-white/10 hover:text-white'}`}
                    >
                        {type === 'Todos' ? 'Todos' : `${DOC_TYPES[type].label} · ${DOC_TYPES[type].desc}`}
                    </button>
                ))}
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={17} />
                <input type="text" placeholder="Buscar por número, cliente u operación..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50" />
            </div>

            {/* Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                <th className="py-4 px-6 font-semibold">Documento</th>
                                <th className="py-4 px-6 font-semibold">Tipo</th>
                                <th className="py-4 px-6 font-semibold hidden md:table-cell">Operación</th>
                                <th className="py-4 px-6 font-semibold hidden lg:table-cell">Cliente</th>
                                <th className="py-4 px-6 font-semibold">Fecha</th>
                                <th className="py-4 px-6 font-semibold text-right">Acción</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-sm">
                            {filtered.length === 0 ? (
                                <tr><td colSpan={6} className="py-16 text-center text-text-muted"><FolderOpen className="mx-auto mb-2 opacity-20" size={32} />No se encontraron documentos.</td></tr>
                            ) : (
                                filtered.map(doc => {
                                    const typeInfo = DOC_TYPES[doc.type];
                                    const Icon = typeInfo?.icon || FileText;
                                    return (
                                        <tr key={doc.id} className="group hover:bg-white/[0.02] transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${typeInfo?.color}`}>
                                                        <Icon size={16} />
                                                    </div>
                                                    <p className="font-mono text-sm text-white">{doc.document_number}</p>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${typeInfo?.color}`}>{typeInfo?.label}</span>
                                            </td>
                                            <td className="py-4 px-6 text-text-muted font-mono hidden md:table-cell">{doc.operation_id}</td>
                                            <td className="py-4 px-6 text-gray-300 hidden lg:table-cell">{doc.client}</td>
                                            <td className="py-4 px-6 text-text-muted">{doc.created_at}</td>
                                            <td className="py-4 px-6 text-right">
                                                <button
                                                    onClick={() => generateLogisticsDocument(doc)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary border border-primary/20 hover:bg-primary/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                                >
                                                    <Download size={13} /> PDF
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <GenerateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onGenerate={handleGenerate} />
        </div>
    );
};

export default Documents;
