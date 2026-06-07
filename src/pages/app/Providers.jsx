import React, { useState, useEffect } from 'react';
import { Building2, Plus, Search, Pencil, Trash2, Phone, Mail, ChevronDown, Loader2 } from 'lucide-react';
import { fetchProviders, createProvider, updateProvider, deleteProvider } from '../../data/supabaseData';
import ProvidersModal from '../../components/ProvidersModal';
import { useAuth } from '../../context/AuthContext';


const TYPE_LABELS = {
    naviera: { label: 'Naviera', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    transportista: { label: 'Transportista', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
    aerolinea: { label: 'Aerolínea', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    puerto: { label: 'Puerto', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
    agente_carga: { label: 'Agente de Carga', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
    corredor_aduana: { label: 'Corredor Aduana', color: 'bg-green-500/10 text-green-400 border-green-500/20' },
    otro: { label: 'Otro', color: 'bg-gray-500/10 text-gray-400 border-gray-500/20' },
};

const Providers = () => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('Todos');

    useEffect(() => {
        if (companyId) {
            loadProviders();
        } else {
            // Demo mode
            setProviders([
                { id: 'p1', name: 'SeaFreight Global', type: 'naviera', contact_name: 'Roberto Méndez', phone: '+1 305-555-1234', email: 'info@seafreight.com', status: 'activo' },
                { id: 'p2', name: 'TransCarga PTY', type: 'transportista', contact_name: 'Luis Herrera', phone: '+507 6555-7890', email: 'ops@transcarga.com', status: 'activo' },
                { id: 'p3', name: 'Copa Cargo', type: 'aerolinea', contact_name: 'Diana Torres', phone: '+507 6222-3333', email: 'cargo@copa.com', status: 'activo' },
            ]);
            setLoading(false);
        }
    }, [companyId]);

    const loadProviders = async () => {
        setLoading(true);
        const data = await fetchProviders(companyId);
        setProviders(data);
        setLoading(false);
    };

    const filtered = providers.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.contact_name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchType = filterType === 'Todos' || p.type === filterType;
        return matchSearch && matchType;
    });

    const handleSave = async (record, isEdit) => {
        if (isEdit) {
            await updateProvider(record.id, record);
        } else {
            await createProvider(companyId, record);
        }
        await loadProviders();
    };

    const handleEdit = (provider) => {
        setEditData(provider);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Eliminar este proveedor?')) {
            await deleteProvider(id);
            await loadProviders();
        }
    };

    const openNew = () => { setEditData(null); setIsModalOpen(true); };

    const activeCount = providers.filter(p => p.status === 'activo').length;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Proveedores</h1>
                    <p className="text-text-muted text-sm">{activeCount} activos · {providers.length} total</p>
                </div>
                <button
                    onClick={openNew}
                    className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105"
                >
                    <Plus size={18} /> Nuevo Proveedor
                </button>
            </div>

            {/* Filters */}
            <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row gap-3 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={17} />
                    <input
                        type="text"
                        placeholder="Buscar por empresa o contacto..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                </div>
                <div className="relative">
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="appearance-none bg-white/5 border border-white/10 text-white text-sm rounded-xl px-4 pr-9 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary/50 cursor-pointer"
                    >
                        <option value="Todos" className="bg-[#0B1220]">Todos los tipos</option>
                        {Object.entries(TYPE_LABELS).map(([val, { label }]) => (
                            <option key={val} value={val} className="bg-[#0B1220]">{label}</option>
                        ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                </div>
            </div>

            {/* Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                <th className="py-4 px-6 font-semibold">Empresa</th>
                                <th className="py-4 px-6 font-semibold">Tipo</th>
                                <th className="py-4 px-6 font-semibold hidden md:table-cell">Contacto</th>
                                <th className="py-4 px-6 font-semibold hidden lg:table-cell">Datos de Contacto</th>
                                <th className="py-4 px-6 font-semibold">Estado</th>
                                <th className="py-4 px-6 font-semibold text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-sm">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-16 text-center text-text-muted">
                                        <Building2 className="mx-auto mb-2 opacity-20" size={32} />
                                        No se encontraron proveedores.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((p) => {
                                    const typeInfo = TYPE_LABELS[p.type] || TYPE_LABELS.otro;
                                    return (
                                        <tr key={p.id} className="group hover:bg-white/[0.02] transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
                                                        <Building2 size={16} />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-white">{p.name}</p>
                                                        <p className="text-xs text-text-muted font-mono">{p.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${typeInfo.color}`}>
                                                    {typeInfo.label}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-gray-300 hidden md:table-cell">{p.contact_name}</td>
                                            <td className="py-4 px-6 hidden lg:table-cell">
                                                <div className="space-y-1">
                                                    <a href={`mailto:${p.email}`} className="flex items-center gap-1.5 text-xs text-text-muted hover:text-primary transition-colors">
                                                        <Mail size={12} /> {p.email}
                                                    </a>
                                                    <a href={`tel:${p.phone}`} className="flex items-center gap-1.5 text-xs text-text-muted hover:text-primary transition-colors">
                                                        <Phone size={12} /> {p.phone}
                                                    </a>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${p.status === 'activo'
                                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                                    : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                                                    }`}>
                                                    {p.status === 'activo' ? '● Activo' : '○ Inactivo'}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => handleEdit(p)}
                                                        className="p-2 text-text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                                                        title="Editar"
                                                    >
                                                        <Pencil size={15} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(p.id)}
                                                        className="p-2 text-text-muted hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-colors"
                                                        title="Eliminar"
                                                    >
                                                        <Trash2 size={15} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ProvidersModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditData(null); }}
                onSave={handleSave}
                editData={editData}
            />
        </div>
    );
};

export default Providers;
