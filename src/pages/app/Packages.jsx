import React, { useState, useEffect } from 'react';
import { Package, Search, Filter, Plus, Loader2, ScanLine } from 'lucide-react';
import ScannerModal from '../../components/ScannerModal'; // ADDED ScannerModal
import { useOutletContext } from 'react-router-dom';

const Packages = () => {
    const { openPackageModal } = useOutletContext();
    const [packagesList, setPackagesList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isScannerOpen, setIsScannerOpen] = useState(false); // ADDED scanner state

    useEffect(() => {
        loadPackages();
    }, []);

    const loadPackages = async () => {
        setLoading(true);
        const data = await fetchPackages();
        setPackagesList(data);
        setLoading(false);
    };

    const handleSavePackage = (data) => {
        setPackagesList(prev => {
            const existingIndex = prev.findIndex(p => p.id === data.trackingId);
            if (existingIndex >= 0) {
                const updated = [...prev];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    client: data.client,
                    type: data.description,
                    weight: data.weight.includes('kg') || data.weight.includes('lb') ? data.weight : `${data.weight} lb`,
                    status: data.status
                };
                return updated;
            } else {
                return [{
                    id: data.trackingId,
                    client: data.client,
                    type: data.description,
                    date: new Date().toISOString().split('T')[0],
                    weight: data.weight.includes('kg') || data.weight.includes('lb') ? data.weight : `${data.weight} lb`,
                    status: data.status
                }, ...prev];
            }
        });
    };

    const handleEditPackage = (pkg) => {
        const data = {
            trackingId: pkg.id,
            client: pkg.client,
            description: pkg.type,
            weight: pkg.weight.replace(' kg', '').replace(' lb', ''),
            dimensions: '10x10x10',
            value: '0.00',
            status: pkg.status
        };
        openPackageModal(data, handleSavePackage);
    };

    return (
        <div className="space-y-8">
            <ScannerModal
                isOpen={isScannerOpen}
                onClose={() => setIsScannerOpen(false)}
                onConfirm={(scannedData) => {
                    handleSavePackage(scannedData);
                }}
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Inventario & Recepción</h1>
                    <p className="text-text-muted">Escanea, captura fotos y asigna ubicaciones físicas en almacén.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => openPackageModal(null, handleSavePackage)}
                        className="bg-white/5 hover:bg-white/10 text-white px-5 py-2.5 rounded-xl font-medium border border-white/10 transition-all flex items-center gap-2"
                    >
                        Ingreso Manual
                    </button>
                    <button
                        onClick={() => setIsScannerOpen(true)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
                    >
                        <ScanLine size={18} />
                        Recibir (Escáner)
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar por tracking, cliente..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors">
                        <Filter size={18} />
                        Filtros
                    </button>
                    <select className="bg-[#0B1220] text-white border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary/50 cursor-pointer">
                        <option>Todos los estados</option>
                        <option>En Almacén</option>
                        <option>En Tránsito</option>
                        <option>Entregado</option>
                    </select>
                </div>
            </div>

            {/* Packages Table */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                <th className="py-4 px-6 font-semibold">Tracking ID</th>
                                <th className="py-4 px-6 font-semibold">Cliente</th>
                                <th className="py-4 px-6 font-semibold">Tipo</th>
                                <th className="py-4 px-6 font-semibold">Fecha</th>
                                <th className="py-4 px-6 font-semibold">Peso</th>
                                <th className="py-4 px-6 font-semibold">Estado</th>
                                <th className="py-4 px-6 font-semibold text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-white/5">
                            {packagesList.map((pkg) => (
                                <tr key={pkg.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="py-4 px-6 text-white font-mono font-medium">{pkg.id}</td>
                                    <td className="py-4 px-6 text-white">{pkg.client}</td>
                                    <td className="py-4 px-6 text-text-muted">{pkg.type}</td>
                                    <td className="py-4 px-6 text-text-muted">{pkg.date}</td>
                                    <td className="py-4 px-6 text-text-muted">{pkg.weight}</td>
                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold 
                                            ${pkg.status === 'Entregado' ? 'bg-green-500/10 text-green-500' :
                                                pkg.status === 'En Tránsito' ? 'bg-blue-500/10 text-blue-500' :
                                                    pkg.status === 'En Almacén' ? 'bg-purple-500/10 text-purple-500' :
                                                        'bg-yellow-500/10 text-yellow-500'
                                            }`}>
                                            {pkg.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <button
                                            onClick={() => handleEditPackage(pkg)}
                                            className="text-primary hover:text-white font-medium text-sm"
                                        >
                                            Editar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default Packages;
