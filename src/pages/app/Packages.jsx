import React, { useState, useEffect, useCallback } from 'react';
import { Package, Search, Plus, Loader2 } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { fetchPackages, updatePackage } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';
import { useDataChanged } from '../../components/AdminModal';
import { PACKAGE_STATUSES, STATUS_STYLES } from '../../config/business';

const Packages = () => {
    const { openPackageModal } = useOutletContext();
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState(() => new URLSearchParams(window.location.search).get('status') || '');
    const [savingId, setSavingId] = useState(null);

    const load = useCallback(async () => {
        if (!companyId) return setLoading(false);
        setPackages(await fetchPackages(companyId));
        setLoading(false);
    }, [companyId]);

    useEffect(() => { load(); }, [load]);
    useDataChanged(load);

    // Cambio de estado en la fila: lo ve el cliente en su portal al instante.
    const changeStatus = async (pkg, status) => {
        setSavingId(pkg._uuid);
        setPackages(list => list.map(p => p._uuid === pkg._uuid ? { ...p, status } : p));
        try {
            await updatePackage(pkg._uuid, { status });
        } catch {
            setPackages(list => list.map(p => p._uuid === pkg._uuid ? { ...p, status: pkg.status } : p));
            alert('No se pudo actualizar el estado.');
        } finally {
            setSavingId(null);
        }
    };

    const q = query.trim().toLowerCase();
    const visible = packages.filter(p =>
        (!statusFilter || p.status === statusFilter) &&
        (!q || [p.id, p.client, p.locker, p.description].some(v => v?.toLowerCase().includes(q)))
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Paquetes</h1>
                    <p className="text-text-muted">{packages.length} en total · cambia el estado y el cliente lo ve en su portal.</p>
                </div>
                <button onClick={() => openPackageModal(null)}
                    className="bg-primary hover:bg-primary-glow text-snow px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-[0_2px_12px_rgba(23,126,249,0.25)]">
                    <Plus size={18} /> Registrar paquete
                </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} aria-hidden="true" />
                    <input type="search" value={query} onChange={e => setQuery(e.target.value)} aria-label="Buscar paquetes"
                        placeholder="Buscar tracking, cliente o casillero…"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary/40" />
                </div>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} aria-label="Filtrar por estado"
                    className="bg-surface-sunken text-white border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/40">
                    <option value="">Todos los estados</option>
                    {PACKAGE_STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
            </div>

            <div className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={28} /></div>
                ) : visible.length === 0 ? (
                    <div className="text-center py-20 px-6">
                        <Package size={36} className="mx-auto text-white/20 mb-3" />
                        <p className="text-white font-semibold">{packages.length ? 'Ningún paquete coincide con la búsqueda' : 'Aún no hay paquetes'}</p>
                        <p className="text-text-muted text-sm mt-1">{packages.length ? 'Prueba con otro término o estado.' : 'Registra el primero cuando llegue a la bodega.'}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead>
                                <tr className="bg-white/[0.03] border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                    <th className="py-3.5 px-5 font-semibold">Tracking</th>
                                    <th className="py-3.5 px-5 font-semibold">Cliente</th>
                                    <th className="py-3.5 px-5 font-semibold">Contenido</th>
                                    <th className="py-3.5 px-5 font-semibold">Peso</th>
                                    <th className="py-3.5 px-5 font-semibold">Ingreso</th>
                                    <th className="py-3.5 px-5 font-semibold">Estado</th>
                                    <th className="py-3.5 px-5"><span className="sr-only">Acciones</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {visible.map(pkg => (
                                    <tr key={pkg._uuid} className="hover:bg-white/[0.02]">
                                        <td className="py-3.5 px-5 text-white font-mono">{pkg.id}</td>
                                        <td className="py-3.5 px-5">
                                            <span className="text-white block">{pkg.client}</span>
                                            {pkg.locker && <span className="text-xs text-text-muted font-mono">{pkg.locker}</span>}
                                        </td>
                                        <td className="py-3.5 px-5 text-text-muted max-w-[220px] truncate">{pkg.description}</td>
                                        <td className="py-3.5 px-5 text-text-muted whitespace-nowrap">{pkg.weight}</td>
                                        <td className="py-3.5 px-5 text-text-muted whitespace-nowrap">{pkg.date}</td>
                                        <td className="py-3.5 px-5">
                                            <select value={pkg.status} disabled={savingId === pkg._uuid}
                                                onChange={e => changeStatus(pkg, e.target.value)}
                                                aria-label={`Estado de ${pkg.id}`}
                                                className={`text-xs font-bold rounded-full border px-3 py-1.5 bg-transparent cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40 ${STATUS_STYLES[pkg.status] || ''}`}>
                                                {PACKAGE_STATUSES.map(s => <option key={s} className="bg-surface-sunken text-white">{s}</option>)}
                                            </select>
                                        </td>
                                        <td className="py-3.5 px-5 text-right">
                                            <button onClick={() => openPackageModal(pkg)} className="text-primary hover:text-white font-medium">Editar</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Packages;
