import React, { useState, useEffect, useCallback } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Users, Search, Loader2, Plus } from 'lucide-react';
import { fetchCustomers } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';
import { useDataChanged } from '../../components/AdminModal';

const Customers = () => {
    const { openClientModal } = useOutletContext();
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');

    const load = useCallback(async () => {
        if (!companyId) return setLoading(false);
        setCustomers(await fetchCustomers(companyId));
        setLoading(false);
    }, [companyId]);

    useEffect(() => { load(); }, [load]);
    useDataChanged(load);

    const q = query.trim().toLowerCase();
    const visible = customers.filter(c => !q || [c.name, c.email, c.phone, c.locker_id].some(v => v?.toLowerCase().includes(q)));

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Clientes</h1>
                    <p className="text-text-muted">{customers.length} con casillero · los que se registran en el sitio aparecen aquí solos.</p>
                </div>
                <button onClick={openClientModal}
                    className="bg-primary hover:bg-primary-glow text-snow px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-[0_2px_12px_rgba(23,126,249,0.25)]">
                    <Plus size={18} /> Nuevo cliente
                </button>
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} aria-hidden="true" />
                <input type="search" value={query} onChange={e => setQuery(e.target.value)} aria-label="Buscar clientes"
                    placeholder="Buscar cliente o casillero…"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary/40" />
            </div>

            <div className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={28} /></div>
                ) : visible.length === 0 ? (
                    <div className="text-center py-20 px-6">
                        <Users size={36} className="mx-auto text-white/20 mb-3" />
                        <p className="text-white font-semibold">{customers.length ? 'Ningún cliente coincide' : 'Aún no hay clientes'}</p>
                        <p className="text-text-muted text-sm mt-1">{customers.length ? 'Prueba con otro término.' : 'Comparte el sitio: al registrarse, cada cliente recibe su casillero.'}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead>
                                <tr className="bg-white/[0.03] border-b border-white/10 text-text-muted text-xs uppercase tracking-wider">
                                    <th className="py-3.5 px-5 font-semibold">Casillero</th>
                                    <th className="py-3.5 px-5 font-semibold">Cliente</th>
                                    <th className="py-3.5 px-5 font-semibold">Contacto</th>
                                    <th className="py-3.5 px-5 font-semibold text-right">Paquetes</th>
                                    <th className="py-3.5 px-5 font-semibold text-right">Por cobrar</th>
                                    <th className="py-3.5 px-5 font-semibold">Desde</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {visible.map(c => (
                                    <tr key={c.id} className="hover:bg-white/[0.02]">
                                        <td className="py-3.5 px-5 font-mono text-primary font-semibold">{c.locker_id}</td>
                                        <td className="py-3.5 px-5">
                                            <Link to={`/app/customers/${c.id}`} className="text-white font-medium hover:text-primary">{c.name}</Link>
                                            <span className="block text-xs text-text-muted">{c.type}</span>
                                        </td>
                                        <td className="py-3.5 px-5 text-text-muted">
                                            {c.email && <a href={`mailto:${c.email}`} className="block hover:text-white">{c.email}</a>}
                                            {c.phone && <span className="block text-xs">{c.phone}</span>}
                                        </td>
                                        <td className="py-3.5 px-5 text-right text-white">{c.package_count}</td>
                                        <td className={`py-3.5 px-5 text-right font-semibold ${c.pending > 0 ? 'text-amber-300' : 'text-text-muted'}`}>
                                            ${c.pending.toFixed(2)}
                                        </td>
                                        <td className="py-3.5 px-5 text-text-muted whitespace-nowrap">{c.created_at}</td>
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

export default Customers;
