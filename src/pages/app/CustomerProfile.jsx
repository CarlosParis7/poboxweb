import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Users, Mail, Phone, MapPin,
    Package, FileText, ArrowLeft,
    Building, TrendingUp, DollarSign
} from 'lucide-react';
import { customers, packages, invoices } from '../../data/mockData';
import { downloadExcel } from '../../utils/excel_utils';

const CustomerProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const customer = customers.find(c => c.id === parseInt(id));

    if (!customer) {
        return (
            <div className="text-center py-12">
                <p className="text-white">Cliente no encontrado</p>
                <button
                    onClick={() => navigate('/app/customers')}
                    className="mt-4 text-primary hover:text-primary-glow"
                >
                    Volver a Clientes
                </button>
            </div>
        );
    }

    // Filter related data (simulated based on name for now, as mockData might not link by ID perfectly everywhere)
    // In a real app we'd filter by customer.id
    // MockData has 'client' string in packages/invoices matching customer.name
    const customerPackages = packages.filter(p => p.client === customer.name);
    const customerInvoices = invoices.filter(i => i.client === customer.name);

    const handleExport = async () => {
        // Preparar datos para excel
        // Mapeamos los paquetes para que coincidan con las columnas esperadas por exportToExcel
        // { header: "ID", key: "id", width: 15 },
        // { header: "Cliente", key: "cliente", width: 25 },
        // { header: "Tipo", key: "tipo", width: 20 },
        // { header: "Estado", key: "estado", width: 20 },
        // { header: "Profit", key: "profit", width: 15 },

        // Asumiendo que queremos exportar los paquetes de este cliente
        // Como no tenemos campo explicitamente llamado "profit" en los paquetes del mock,
        // Usaremos el peso o un valor dummy, o el monto de facturas si estuviera mezclado.
        // Para este ejemplo usaremos los paquetes.

        const dataToExport = customerPackages.map(pkg => ({
            id: pkg.id,
            cliente: pkg.client,
            tipo: pkg.type,
            estado: pkg.status,
            profit: 0 // Placeholder as mock data doesn't have profit per package
        }));

        await downloadExcel(dataToExport, `reporte_cliente_${customer.id}.xlsx`);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/app/customers')}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-white">{customer.name}</h1>
                    <p className="text-text-muted text-sm">Perfil del Cliente</p>
                </div>
                <div className="ml-auto flex gap-2">
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-colors font-medium"
                    >
                        <FileText size={18} />
                        Exportar Excel
                    </button>
                    <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase border border-primary/20">
                        {customer.plan}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-text-muted text-xs font-bold uppercase border border-white/10">
                        {customer.type}
                    </span>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-text-muted text-sm mb-1">Paquetes Totales</p>
                            <h3 className="text-2xl font-bold text-white">{customerPackages.length}</h3>
                        </div>
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                            <Package size={20} />
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-text-muted text-sm mb-1">Facturas Pendientes</p>
                            <h3 className="text-2xl font-bold text-white">
                                {customerInvoices.filter(i => i.status === 'Pendiente' || i.status === 'Vencida').length}
                            </h3>
                        </div>
                        <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-500">
                            <FileText size={20} />
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-text-muted text-sm mb-1">Saldo Actual</p>
                            <h3 className={`text-2xl font-bold ${customer.balances !== '$0.00' ? 'text-red-500' : 'text-green-500'}`}>
                                {customer.balances}
                            </h3>
                        </div>
                        <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                            <DollarSign size={20} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Contact Info */}
                <div className="glass-card p-6 rounded-2xl h-fit">
                    <h3 className="text-lg font-bold text-white mb-4">Información de Contacto</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-text-muted">
                            <Mail size={18} />
                            <span>cliente@email.com</span>
                        </div>
                        <div className="flex items-center gap-3 text-text-muted">
                            <Phone size={18} />
                            <span>+1 234 567 890</span>
                        </div>
                        <div className="flex items-center gap-3 text-text-muted">
                            <MapPin size={18} />
                            <span>Miami, FL 33166</span>
                        </div>
                        <div className="flex items-center gap-3 text-text-muted">
                            <Building size={18} />
                            <span>Casillero: BOX-{10000 + customer.id}</span>
                        </div>
                    </div>
                </div>

                {/* Recent Activity / Packages */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Packages Section */}
                    <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white">Últimos Paquetes</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">ID</th>
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">Fecha</th>
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">Tipo</th>
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">Peso</th>
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">Estado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customerPackages.length > 0 ? customerPackages.map((pkg) => (
                                        <tr key={pkg.id} className="border-b border-white/5 last:border-0">
                                            <td className="py-3 text-sm text-white font-medium">{pkg.id}</td>
                                            <td className="py-3 text-sm text-text-muted">{pkg.date}</td>
                                            <td className="py-3 text-sm text-text-muted">{pkg.type}</td>
                                            <td className="py-3 text-sm text-text-muted">{pkg.weight}</td>
                                            <td className="py-3">
                                                <span className={`px-2 py-1 rounded text-xs font-medium ${pkg.status === 'Entregado' ? 'bg-green-500/10 text-green-500' :
                                                    pkg.status === 'En Tránsito' ? 'bg-blue-500/10 text-blue-500' :
                                                        'bg-yellow-500/10 text-yellow-500'
                                                    }`}>
                                                    {pkg.status}
                                                </span>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="5" className="py-4 text-center text-text-muted text-sm">
                                                No hay paquetes registrados
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Invoices Section */}
                    <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white">Facturas Recientes</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">ID</th>
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">Fecha</th>
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">Monto</th>
                                        <th className="text-left py-3 text-sm font-medium text-text-muted">Estado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customerInvoices.length > 0 ? customerInvoices.map((inv) => (
                                        <tr key={inv.id} className="border-b border-white/5 last:border-0">
                                            <td className="py-3 text-sm text-white font-medium">{inv.id}</td>
                                            <td className="py-3 text-sm text-text-muted">{inv.date}</td>
                                            <td className="py-3 text-sm text-white font-bold">{inv.amount}</td>
                                            <td className="py-3">
                                                <span className={`px-2 py-1 rounded text-xs font-medium ${inv.status === 'Pagada' ? 'bg-green-500/10 text-green-500' :
                                                    inv.status === 'Pendiente' ? 'bg-yellow-500/10 text-yellow-500' :
                                                        'bg-red-500/10 text-red-500'
                                                    }`}>
                                                    {inv.status}
                                                </span>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="4" className="py-4 text-center text-text-muted text-sm">
                                                No hay facturas registradas
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerProfile;
