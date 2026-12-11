import React, { useState, useEffect } from 'react';
import { Search, Box, MapPin, Calendar, Scale, X, CheckCircle, Clock, ChevronRight, Info, Loader2 } from 'lucide-react';
import { fetchPackages } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';
import { PACKAGE_STATUSES, STATUS_STYLES, whatsappUrl } from '../../config/business';
import { useT } from '../../i18n/prefs';

const ClientPackages = () => {
    const { profile } = useAuth();
    const t = useT();
    const clientName = profile?.name || 'Cliente';
    const companyId = profile?.company_id;
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [searchTerm, setSearchTerm] = useState(() => new URLSearchParams(window.location.search).get('q') || '');
    const [statusFilter, setStatusFilter] = useState(() => {
        const qs = new URLSearchParams(window.location.search);
        const st = qs.get('status');
        return ({ transit: 'En Tránsito', ready: 'Listo para Retiro' })[qs.get('filter')] || (PACKAGE_STATUSES.includes(st) ? st : '');
    });

    useEffect(() => {
        if (companyId) {
            loadData();
        } else {
            setLoading(false); // cuenta aún sin vincular: estado vacío
        }
    }, [clientName, companyId]);

    const loadData = async () => {
        setLoading(true);
        const allPackages = await fetchPackages(companyId);
        const myPackages = allPackages; // RLS: el cliente solo recibe sus paquetes

        const enriched = myPackages.map(pkg => {
            const currentIdx = PACKAGE_STATUSES.indexOf(pkg.status);
            return {
                ...pkg,
                desc: pkg.description || t('Paquete'),
                origin: 'Miami, FL',
                history: PACKAGE_STATUSES.map((step, idx) => ({
                    event: step,
                    date: idx === 0 ? t('Recibido {d}', { d: pkg.date }) : t(idx === currentIdx ? 'Estado actual' : idx < currentIdx ? 'Completado' : 'Pendiente'),
                    done: idx <= currentIdx,
                })),
            };
        });

        setPackages(enriched);
        setLoading(false);
    };

    const q = searchTerm.trim().toLowerCase();
    const filtered = packages.filter(pkg =>
        (!statusFilter || pkg.status === statusFilter) &&
        (!q || pkg.id?.toLowerCase().includes(q) || pkg.desc?.toLowerCase().includes(q))
    );

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">{t('Mis Paquetes')}</h1>
                    <p className="text-gray-400 text-sm mt-1">{t('Gestiona tus envíos activos e historial.')}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative flex-1 sm:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder={t('Buscar por tracking o contenido')}
                            aria-label={t('Buscar paquetes')}
                            className="w-full bg-surface-well border border-white/10 rounded-xl pl-12 pr-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 focus:bg-white/[0.02] transition-all placeholder-gray-600"
                        />
                    </div>
                    <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} aria-label={t('Filtrar por estado')}
                        className="px-4 py-2.5 rounded-xl bg-surface-well text-white border border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50">
                        <option value="">{t('Todos los estados')}</option>
                        {PACKAGE_STATUSES.map(st => <option key={st} value={st}>{t(st)}</option>)}
                    </select>
                </div>
            </div>

            {/* List */}
            <div className="grid gap-4">
                {filtered.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 border border-dashed border-white/10 rounded-2xl">
                        {t(packages.length ? 'Ningún paquete coincide con la búsqueda.' : 'Aún no tienes paquetes. Cuando compres usando tu dirección de Miami, aparecerán aquí al llegar a la bodega.')}
                    </div>
                ) : filtered.map((pkg) => (
                    <div
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkg)}
                        className="group glass-card p-5 rounded-2xl cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 border-white/5 bg-surface-well/50"
                    >
                        <div className="flex items-start gap-5">
                            <div className="p-3.5 bg-gray-800/50 rounded-2xl text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                                <Box size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{pkg.desc}</h3>
                                <p className="text-sm text-gray-500 font-mono tracking-wide mt-0.5">{pkg.id}</p>
                                <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500 font-medium">
                                    <span className="flex items-center gap-1.5"><MapPin size={13} /> {pkg.origin}</span>
                                    <span className="flex items-center gap-1.5"><Calendar size={13} /> {pkg.date}</span>
                                    <span className="flex items-center gap-1.5"><Scale size={13} /> {pkg.weight}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between md:justify-end gap-5 border-t md:border-t-0 border-white/5 pt-4 md:pt-0 min-w-[280px]">
                            <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${STATUS_STYLES[pkg.status] || ''}`}>
                                {t(pkg.status)}
                            </span>

                            <div className="flex gap-3 w-full sm:w-auto">
                                <div className="flex items-center gap-1 text-sm text-gray-500 group-hover:text-white transition-colors">
                                    {t('Ver detalle')} <ChevronRight size={16} />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Promo / Tip Block */}
            <div className="mt-8 p-1 border border-white/5 rounded-2xl bg-surface-well/30">
                <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent p-4 rounded-xl flex items-center gap-4">
                    <div className="p-2 bg-primary/20 rounded-lg text-primary shrink-0">
                        <Info size={20} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm">{t('Tip de ahorro')}</h4>
                        <p className="text-gray-400 text-xs sm:text-sm mt-0.5">{t('Consolida varios paquetes en un solo envío para reducir costos de logística.')} <a href={whatsappUrl(t('Hola, quiero consolidar varios paquetes.'))} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t('Pídelo por WhatsApp')}</a></p>
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            {selectedPackage && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
                    <div className="w-full max-w-2xl glass-card rounded-2xl overflow-hidden animate-in zoom-in-95 border border-white/10 shadow-2xl">
                        <div className="p-6 border-b border-white/10 flex justify-between items-start bg-white/[0.02]">
                            <div>
                                <h2 className="text-2xl font-bold text-white">{selectedPackage.desc}</h2>
                                <p className="text-primary font-mono mt-1">{selectedPackage.id}</p>
                            </div>
                            <button onClick={() => setSelectedPackage(null)} aria-label={t('Cerrar')} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8 bg-surface-well">
                            {/* Info */}
                            <div className="space-y-6">
                                <div>
                                    <label className="text-xs text-gray-500 uppercase tracking-wider font-bold">{t('Estado actual')}</label>
                                    <p className="text-xl font-bold text-white flex items-center gap-2 mt-1">
                                        <span className={`w-2.5 h-2.5 rounded-full ${selectedPackage.status === 'Listo para Retiro' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                                            }`}></span>
                                        {t(selectedPackage.status)}
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                                        <label className="text-xs text-gray-500 uppercase tracking-wider font-bold block mb-1">{t('Peso')}</label>
                                        <p className="text-white font-medium">{selectedPackage.weight}</p>
                                    </div>
                                    <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                                        <label className="text-xs text-gray-500 uppercase tracking-wider font-bold block mb-1">{t('Origen')}</label>
                                        <p className="text-white font-medium">{selectedPackage.origin}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="relative">
                                <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
                                    <Clock size={16} className="text-primary" />
                                    {t('Historial de rastreo')}
                                </h3>
                                <div className="absolute left-[15px] top-8 bottom-0 w-[2px] bg-white/5" />
                                <div className="space-y-6 relative">
                                    {selectedPackage.history.map((event, idx) => (
                                        <div key={idx} className="relative flex gap-4 group">
                                            <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors
                                                ${event.done ? 'bg-primary border-primary text-snow shadow-lg shadow-primary/20' : 'bg-surface-sunken border-white/10 text-gray-600'}`}>
                                                {event.done ? <CheckCircle size={14} /> : <div className="w-2 h-2 rounded-full bg-current" />}
                                            </div>
                                            <div className={`${event.done ? '' : 'opacity-40'}`}>
                                                <p className="text-white font-bold text-sm">{t(event.event)}</p>
                                                <p className="text-xs text-gray-500 mt-0.5">{event.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientPackages;
