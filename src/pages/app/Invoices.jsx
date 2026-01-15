import React from 'react';
import { FileText, Download, Plus } from 'lucide-react';
import { invoices } from '../../data/mockData';

const Invoices = () => {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Facturación</h1>
                    <p className="text-text-muted">Gestiona cobros y facturas pendientes.</p>
                </div>
                <button className="bg-primary hover:bg-primary-glow text-white px-6 py-3 rounded-full font-bold shadow-lg transition-all flex items-center gap-2">
                    <Plus size={20} />
                    Crear Factura
                </button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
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
                        {invoices.map((inv) => (
                            <tr key={inv.id} className="hover:bg-white/5 transition-colors">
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
                                    <button className="text-text-muted hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors">
                                        <Download size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Invoices;
