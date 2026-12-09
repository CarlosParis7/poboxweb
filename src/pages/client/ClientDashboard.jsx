import React, { useState, useEffect } from 'react';
import { Package, Copy, CheckCircle2, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPackages, fetchInvoices } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';
import { PACKAGE_STATUSES, STATUS_STYLES, WAREHOUSE } from '../../config/business';
import ShippingLabel from '../../components/ShippingLabel';
import { showLocker } from '../../utils/scan';

const STEP_HINT = {
    'En Miami': 'Recibido en nuestra bodega',
    'En Tránsito': 'Volando a Panamá',
    'En Aduana': 'Trámite en aduana',
    'Listo para Retiro': 'Pasa a buscarlo',
    'Entregado': 'Ya es tuyo',
};

const ClientDashboard = () => {
    const { profile, user } = useAuth();
    const name = profile?.name || user?.email || 'Cliente';
    const locker = showLocker(profile?.locker_id);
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

    const count = (st) => packages.filter(p => p.status === st).length;
    const onTheWay = packages.filter(p => p.status !== 'Entregado').length;
    const pending = invoices.filter(i => i.status === 'Pendiente');
    const pendingTotal = pending.reduce((s, i) => s + Number(i.amount_raw || 0), 0);

    const copy = () => {
        navigator.clipboard?.writeText(`${name} ${locker || ''}\n${WAREHOUSE.street}\n${WAREHOUSE.city}, ${WAREHOUSE.state} ${WAREHOUSE.zip}\n${WAREHOUSE.phone}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) {
        return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h1 className="font-display text-3xl font-bold tracking-tight">Hola, {name.split(' ')[0]}</h1>
                <p className="text-text-muted mt-1">
                    {onTheWay ? `Tienes ${onTheWay} ${onTheWay === 1 ? 'envío' : 'envíos'} en camino.` : 'Todo tranquilo por ahora. Tu dirección está lista para tu próxima compra.'}
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Etiqueta con la dirección de Miami */}
                <section className="rounded-3xl bg-[#0B223D] p-6 md:p-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(23,126,249,0.35),transparent_55%)]" aria-hidden="true" />
                    <div className="relative">
                        <h2 className="font-semibold">Tu dirección en Miami</h2>
                        <p className="text-sm text-white/60 mb-6">Pégala como Shipping Address. Nombre y casillero tal cual.</p>
                        <ShippingLabel name={name} locker={locker || 'BOXU'} />
                        <button onClick={copy} className={`mt-6 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-colors ${copied ? 'bg-emerald-500 text-white' : 'bg-primary hover:bg-primary-glow text-white'}`}>
                            {copied ? <><CheckCircle2 size={17} /> Dirección copiada</> : <><Copy size={17} /> Copiar dirección</>}
                        </button>
                    </div>
                </section>

                {/* Dónde están tus paquetes */}
                <section className="rounded-3xl border border-white/10 bg-[#0A1424] p-6 md:p-8 flex flex-col">
                    <h2 className="font-semibold mb-6">Dónde están tus paquetes</h2>
                    <ol className="flex-1">
                        {PACKAGE_STATUSES.map((st, i) => {
                            const n = count(st);
                            return (
                                <li key={st} className="relative pl-9">
                                    {i < PACKAGE_STATUSES.length - 1 && <span className="absolute left-[11px] top-7 bottom-0 w-px bg-white/10" aria-hidden="true" />}
                                    <span className={`absolute left-0 top-3 w-[23px] h-[23px] rounded-full border-2 flex items-center justify-center ${n ? 'border-primary bg-primary/20' : 'border-white/15'}`} aria-hidden="true">
                                        {n > 0 && <span className="w-2 h-2 rounded-full bg-primary" />}
                                    </span>
                                    <Link to={`/client/packages?status=${encodeURIComponent(st)}`} className="flex items-center justify-between gap-3 py-3 group">
                                        <span>
                                            <span className={`block font-semibold ${n ? 'text-white' : 'text-white/45'}`}>{st}</span>
                                            <span className="block text-xs text-text-faint">{STEP_HINT[st]}</span>
                                        </span>
                                        <span className={`font-brand font-extrabold text-2xl tabular-nums ${n ? 'text-white group-hover:text-primary' : 'text-white/20'}`}>{n}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ol>
                    {pending.length > 0 && (
                        <Link to="/client/invoices" className="mt-6 flex items-center gap-3 rounded-2xl px-4 py-3.5 bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/15 transition-colors">
                            <AlertCircle size={20} className="text-amber-300 shrink-0" />
                            <span className="flex-1 text-sm text-amber-100"><b>${pendingTotal.toFixed(2)}</b> por pagar · {pending.length} {pending.length === 1 ? 'factura' : 'facturas'}</span>
                            <ArrowRight size={16} className="text-amber-300" />
                        </Link>
                    )}
                </section>
            </div>

            {/* Movimientos recientes */}
            <section className="rounded-3xl border border-white/10 bg-[#0A1424] overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                    <h2 className="font-semibold">Movimientos recientes</h2>
                    <Link to="/client/packages" className="text-sm text-primary hover:text-white transition-colors">Historial completo</Link>
                </div>
                {packages.length === 0 ? (
                    <div className="px-6 py-12 text-center">
                        <Package className="mx-auto text-white/20 mb-3" size={32} />
                        <p className="text-text-muted">Cuando llegue tu primera compra a Miami, la verás aquí.</p>
                    </div>
                ) : (
                    <ul className="divide-y divide-white/5">
                        {packages.slice(0, 5).map(pkg => (
                            <li key={pkg.id}>
                                <Link to={`/client/packages?q=${encodeURIComponent(pkg.id)}`} className="grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(0,1.5fr)_90px_110px_auto] items-center gap-4 px-6 py-4 hover:bg-white/[0.03] transition-colors">
                                    <span className="min-w-0">
                                        <span className="block text-sm font-semibold truncate">{pkg.description || 'Paquete'}</span>
                                        <span className="block text-xs text-text-muted font-mono truncate">{pkg.id}</span>
                                    </span>
                                    <span className="hidden sm:block text-sm text-text-muted">{pkg.weight}</span>
                                    <span className="hidden sm:block text-sm text-text-muted">{pkg.date}</span>
                                    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${STATUS_STYLES[pkg.status] || ''}`}>{pkg.status}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
};

export default ClientDashboard;
