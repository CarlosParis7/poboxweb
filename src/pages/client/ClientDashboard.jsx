import React, { useState, useEffect } from 'react';
import { Package, Building2, Clock, Copy, CheckCircle2, ArrowRight, Loader2, Plane, PackageCheck, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPackages, fetchInvoices } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';
import { STATUS_STYLES, WAREHOUSE, RATES } from '../../config/business';
import { LogoMark } from '../../components/Logo';

const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
};
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const ClientDashboard = () => {
    const { profile, user } = useAuth();
    const name = profile?.name || user?.email || 'Cliente';
    const locker = profile?.locker_id;
    const companyId = profile?.company_id;
    const [packages, setPackages] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!companyId) { setLoading(false); return; } // cuenta aún sin vincular: estado vacío
        Promise.all([fetchPackages(companyId), fetchInvoices(companyId)])
            .then(([pkgs, invs]) => { setPackages(pkgs); setInvoices(invs); })
            .finally(() => setLoading(false));
    }, [companyId]);

    const active = packages.filter(p => p.status !== 'Entregado');
    const inTransit = packages.filter(p => p.status === 'En Tránsito').length;
    const ready = packages.filter(p => p.status === 'Listo para Retiro').length;
    const pending = invoices.filter(i => i.status === 'Pendiente').length;

    const address = `${name} / ${locker || 'TU CASILLERO'}, ${WAREHOUSE.street}, ${WAREHOUSE.city}, ${WAREHOUSE.state} ${WAREHOUSE.zip}, ${WAREHOUSE.phone}`;
    const copy = () => {
        navigator.clipboard?.writeText(address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) {
        return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Bienvenida + dirección */}
            <section className="rounded-3xl border border-white/10 overflow-hidden bg-[#0A1424]">
                <div className="relative min-h-[240px] px-6 py-8 md:px-10 md:py-10 bg-gradient-to-br from-[#0B223D] via-[#0A1A30] to-[#081325] overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)', backgroundSize: '48px 48px' }} aria-hidden="true" />
                    <div className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-primary/25 blur-[110px]" aria-hidden="true" />

                    {/* Ilustración de marca: cubo + ruta Miami → Panamá */}
                    <div className="hidden md:flex absolute right-10 inset-y-0 items-center gap-8" aria-hidden="true">
                        <div className="flex flex-col items-center gap-2 text-xs font-semibold text-white/60">
                            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">MIA</span>
                            <span className="h-14 border-l-2 border-dashed border-primary/50 relative"><Plane size={16} className="absolute -left-[9px] top-4 rotate-90 text-primary" /></span>
                            <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-white">PTY</span>
                        </div>
                        <LogoMark className="h-40 w-auto text-white drop-shadow-[0_0_40px_rgba(23,126,249,0.45)]" />
                    </div>

                    <div className="relative max-w-xl">
                        <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-3">{greeting()}, {name.split(' ')[0]}</h1>
                        <div className="flex flex-wrap items-center gap-2 mb-6">
                            <span className="text-sm font-medium text-white/80">Casillero <span className="font-mono text-white">{locker || 'asignando…'}</span></span>
                            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-primary/40 text-primary bg-primary/10">Aéreo · Miami → Panamá</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Link to="/client/quoter" className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/10 hover:border-primary/50 text-sm font-semibold transition-colors">Silver · ${RATES.silver.toFixed(2)}/lb</Link>
                            <Link to="/client/quoter" className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/10 hover:border-primary/50 text-sm font-semibold transition-colors">Silver One · ${RATES.silverOne.toFixed(2)}/lb</Link>
                            <Link to="/client/packages" className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/10 hover:border-primary/50 text-sm font-semibold transition-colors">Rastrear paquete</Link>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 px-6 py-5 md:px-10">
                    <Building2 size={22} className="text-primary shrink-0 hidden sm:block" />
                    <div className="min-w-0 flex-1">
                        <p className="text-xs text-text-muted mb-1">Tu dirección en Miami · úsala como Shipping Address</p>
                        <p className="font-medium text-white break-words">{address}</p>
                        <p className="text-xs text-text-muted mt-1.5 flex items-center gap-1.5"><Clock size={12} /> 2–3 días hábiles a Panamá</p>
                    </div>
                    <button onClick={copy} className={`shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${copied ? 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10' : 'border-white/15 hover:border-white/30 bg-white/[0.03]'}`}>
                        {copied ? <><CheckCircle2 size={16} /> Copiada</> : <><Copy size={16} /> Copiar</>}
                    </button>
                </div>
            </section>

            {/* Avisos */}
            {(ready > 0 || pending > 0) && (
                <div className="grid sm:grid-cols-2 gap-3">
                    {ready > 0 && (
                        <Link to="/client/packages?filter=ready" className="flex items-center gap-3 rounded-2xl px-5 py-4 border border-emerald-500/25 bg-emerald-500/10 hover:bg-emerald-500/15 transition-colors">
                            <PackageCheck className="text-emerald-300" size={22} />
                            <span className="flex-1 text-sm font-semibold text-emerald-200">{plural(ready, 'paquete listo', 'paquetes listos')} para retirar</span>
                            <ArrowRight size={16} className="text-emerald-300" />
                        </Link>
                    )}
                    {pending > 0 && (
                        <Link to="/client/invoices" className="flex items-center gap-3 rounded-2xl px-5 py-4 border border-amber-500/25 bg-amber-500/10 hover:bg-amber-500/15 transition-colors">
                            <AlertCircle className="text-amber-300" size={22} />
                            <span className="flex-1 text-sm font-semibold text-amber-200">{plural(pending, 'factura pendiente', 'facturas pendientes')}</span>
                            <ArrowRight size={16} className="text-amber-300" />
                        </Link>
                    )}
                </div>
            )}

            {/* Paquetes activos */}
            <section>
                <div className="flex items-end justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold">Paquetes activos</h2>
                        <p className="text-sm text-text-muted">{inTransit} en tránsito</p>
                    </div>
                    <Link to="/client/packages" className="text-sm font-semibold text-white/80 hover:text-white flex items-center gap-1.5">Ver todos <ArrowRight size={16} /></Link>
                </div>

                {active.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#0A1424] p-10 text-center text-text-muted">
                        No tienes paquetes activos. Compra con tu dirección de Miami y aquí verás cada envío.
                    </div>
                ) : (
                    <div className="rounded-2xl border border-white/10 bg-[#0A1424] divide-y divide-white/5 overflow-hidden">
                        {active.slice(0, 6).map(pkg => (
                            <Link key={pkg.id} to={`/client/packages?q=${encodeURIComponent(pkg.id)}`} className="group flex items-center gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors">
                                <span className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-muted group-hover:text-primary group-hover:bg-primary/10 transition-colors shrink-0"><Package size={18} /></span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-semibold text-white truncate">{pkg.description || 'Paquete'}</span>
                                    <span className="block text-xs text-text-muted font-mono truncate">{pkg.id} · {pkg.weight} · {pkg.date}</span>
                                </span>
                                <span className={`px-3 py-1.5 rounded-lg text-xs font-bold border shrink-0 ${STATUS_STYLES[pkg.status] || ''}`}>{pkg.status}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default ClientDashboard;
