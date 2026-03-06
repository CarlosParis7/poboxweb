import React, { useState, useEffect } from 'react';
import { FileText, Download, Plus, Search, Filter, Loader2 } from 'lucide-react';
import { fetchInvoices, createInvoice } from '../../data/supabaseData';
import CreateInvoiceModal from '../../components/CreateInvoiceModal';
import { useAuth } from '../../context/AuthContext';
import { generateInvoicePDF } from '../../utils/invoiceGenerator';


const Invoices = () => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('Todos los estados');

    // Load invoices from Supabase
    useEffect(() => {
        const load = async () => {
            if (!companyId) {
                setInvoices([
                    { id: 'INV-2026-001', client: 'Juan Pérez', date: '2026-03-01', amount: '$125.00', status: 'Pendiente' },
                    { id: 'INV-2026-002', client: 'María López', date: '2026-02-28', amount: '$89.50', status: 'Pagada' },
                    { id: 'INV-2026-003', client: 'Carlos Ruiz', date: '2026-02-20', amount: '$340.00', status: 'Pendiente' },
                    { id: 'INV-2026-004', client: 'Ana García', date: '2026-02-15', amount: '$55.00', status: 'Pagada' },
                ]);
                setLoading(false);
                return;
            }
            const data = await fetchInvoices(companyId);
            setInvoices(data);
            setLoading(false);
        };
        load();
    }, [companyId]);

    const handleCreateInvoice = (newInvoice) => {
        setInvoices([newInvoice, ...invoices]);
    };

    const filteredInvoices = invoices.filter(inv => {
        const matchesSearch = inv.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
            inv.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'Todos los estados' || inv.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    const handleDownloadInvoice = (invoice) => {
        generateInvoicePDF(invoice);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Facturación</h1>
                    <p className="text-text-muted">Gestiona cobros y facturas pendientes.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary hover:bg-primary-glow text-white px-6 py-3 rounded-full font-bold shadow-lg transition-all flex items-center gap-2"
                >
                    <Plus size={20} />
                    Crear Factura
                </button>
            </div>

            {/* Filters Bar */}
            <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar por cliente, ID de factura..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors">
                        <Filter size={18} />
                        Filtros
                    </button>
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-[#0B1220] text-white border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary/50 cursor-pointer"
                    >
                        <option>Todos los estados</option>
                        <option>Pendiente</option>
                        <option>Pagada</option>
                        <option>Vencida</option>
                    </select>
                </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                <th className="py-4 px-6 font-semibold">Factura #</th>
                                <th className="py-4 px-6 font-semibold">Cliente</th>
                                <th className="py-4 px-6 font-semibold">Fecha</th>
                                <th className="py-4 px-6 font-semibold">Monto</th>
                                <th className="py-4 px-6 font-semibold">Estado</th>
                                <th className="py-4 px-6 font-semibold text-right">Descargar</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-white/5">
                            {filteredInvoices.map((inv) => (
                                <tr key={inv.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="py-4 px-6 text-white font-mono font-medium">{inv.id}</td>
                                    <td className="py-4 px-6 text-white">{inv.client}</td>
                                    <td className="py-4 px-6 text-text-muted">{inv.date}</td>
                                    <td className="py-4 px-6 text-white font-bold">{inv.amount}</td>
                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold
                                            ${inv.status === 'Pagada' ? 'bg-green-500/10 text-green-500' :
                                                inv.status === 'Vencida' ? 'bg-red-500/10 text-red-500' :
                                                    'bg-yellow-500/10 text-yellow-500'
                                            }`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <button
                                            onClick={() => handleDownloadInvoice(inv)}
                                            className="text-text-muted hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors group-hover:bg-white/10"
                                            title="Descargar Factura"
                                        >
                                            <Download size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <CreateInvoiceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCreate={handleCreateInvoice}
            />
        </div>
    );
};

export default Invoices;
