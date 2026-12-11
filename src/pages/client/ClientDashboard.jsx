import { useState, useEffect, useCallback } from 'react';
import { Copy, Check, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPackages, fetchInvoices, fetchPrealerts, refreshCarrierTracking } from '../../data/supabaseData';
import CarrierTracking from '../../components/CarrierTracking';
import { useAuth } from '../../context/AuthContext';
import { PACKAGE_STATUSES, addressText } from '../../config/business';
import ShippingLabel from '../../components/ShippingLabel';
import { showLocker } from '../../utils/scan';
import { useT } from '../../i18n/prefs';

const STEP_HINT = {
    'En Miami': 'Llegó a nuestra bodega en Miami',
    'En Tránsito': 'Va en vuelo a Panamá',
    'En Aduana': 'En trámite de aduana en Panamá',
    'Listo para Retiro': 'Ya puedes pasar a buscarlo',
    'Entregado': 'Entregado',
};
const SHORT = ['Miami', 'Vuelo', 'Aduana', 'Listo', 'Entregado'];

// Un paquete en camino: dónde está, sobre la ruta de 5 etapas.
const PackageRow = ({ pkg }) => {
    const t = useT();
    const at = PACKAGE_STATUSES.indexOf(pkg.status);
    const ready = pkg.status === 'Listo para Retiro';
    return (
        <li>
            <Link to={`/client/packages?q=${encodeURIComponent(pkg.id)}`} className="block py-5 group">
                <div className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold truncate group-hover:text-primary transition-colors">{pkg.description || t('Paquete')}</p>
                    <p className="text-sm text-text-faint shrink-0">{pkg.weight}</p>
                </div>
                <p className="text-xs text-text-faint font-mono truncate mt-0.5">{pkg.id}</p>

                <div className="mt-4 grid grid-cols-5 gap-1.5" role="img" aria-label={t('Etapa {n} de 5: {s}', { n: at + 1, s: t(pkg.status) })}>
                    {SHORT.map((s, i) => (
                        <div key={s}>
                            <div className={`h-1.5 rounded-full ${i <= at ? (ready ? 'bg-success' : 'bg-primary') : 'bg-white/10'}`} />
                            <p className={`hidden sm:block mt-2 text-xs ${i === at ? 'text-white font-semibold' : 'text-text-faint'}`}>{t(s)}</p>
                        </div>
                    ))}
                </div>
                <p className={`mt-3 text-sm font-medium ${ready ? 'text-success' : 'text-text-muted'}`}>{t(STEP_HINT[pkg.status] || pkg.status)}</p>
            </Link>
        </li>
    );
};

const ClientDashboard = () => {
    const { profile, user } = useAuth();
    const t = useT();
    const name = profile?.name || user?.email || t('Cliente');
    const locker = showLocker(profile?.locker_id);
    const companyId = profile?.company_id;
    const [packages, setPackages] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [prealerts, setPrealerts] = useState([]);
    const [configured, setConfigured] = useState(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    // Lee las prealertas y, si toca, le pide a 17TRACK lo nuevo (la función cachea 30 min por guía).
    const loadPrealerts = useCallback(async (ask = true) => {
        setPrealerts(await fetchPrealerts());
        if (!ask) return;
        const res = await refreshCarrierTracking().catch(() => null);
        if (res) setConfigured(res.configured);
        if (res?.updated) setPrealerts(await fetchPrealerts());
    }, []);

    useEffect(() => {
        if (!companyId) { setLoading(false); return; } // cuenta aún sin vincular: estado vacío
        Promise.all([fetchPackages(companyId), fetchInvoices(companyId)])
            .then(([pkgs, invs]) => { setPackages(pkgs); setInvoices(invs); })
            .finally(() => setLoading(false));
        if (!profile?.customer_id) return;
        loadPrealerts();
        const timer = setInterval(() => { if (!document.hidden) loadPrealerts(); }, 10 * 60 * 1000);
        return () => clearInterval(timer);
    }, [companyId, profile?.customer_id, loadPrealerts]);

    const active = packages.filter(p => p.status !== 'Entregado');
    const inMiami = new Set(packages.map(p => p.id.toUpperCase()));
    const coming = prealerts.filter(a => !inMiami.has(a.tracking_number.toUpperCase()));
    const delivered = packages.length - active.length;
    const ready = active.filter(p => p.status === 'Listo para Retiro').length;
    const pending = invoices.filter(i => i.status === 'Pendiente');
    const pendingTotal = pending.reduce((s, i) => s + Number(i.amount_raw || 0), 0);

    const copy = () => {
        navigator.clipboard?.writeText(addressText(name, locker));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) {
        return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;
    }

    const summary = ready
        ? t(ready === 1 ? 'Tienes un paquete listo para retirar.' : 'Tienes {n} paquetes listos para retirar.', { n: ready })
        : active.length
            ? t(active.length === 1 ? 'Tienes un envío en camino.' : 'Tienes {n} envíos en camino.', { n: active.length })
            : coming.length
                ? t(coming.length === 1 ? 'Tienes una compra por llegar a Miami.' : 'Tienes {n} compras por llegar a Miami.', { n: coming.length })
                : t('No tienes envíos en camino. Tu dirección está lista para tu próxima compra.');

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-[2.25rem] md:text-[2.75rem] font-extrabold leading-none tracking-[-0.03em]">{t('Hola, {name}', { name: name.split(' ')[0] })}</h1>
            <p className="text-text-muted text-lg mt-3">{summary}</p>

            {pending.length > 0 && (
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-amber-400/10 border border-amber-400/25 px-5 py-4">
                    <p className="text-amber-100">
                        {t('Tienes')} <b className="text-white">${pendingTotal.toFixed(2)}</b> {t(pending.length === 1 ? 'por pagar en una factura.' : 'por pagar en {n} facturas.', { n: pending.length })}
                    </p>
                    <Link to="/client/invoices" className="shrink-0 text-center bg-amber-300 hover:bg-amber-200 text-[#2a1a00] font-bold text-sm px-5 py-2.5 rounded-xl transition-colors">
                        {t('Ver y pagar')}
                    </Link>
                </div>
            )}

            <div className="mt-10 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-12 lg:gap-14 items-start">
                {/* Sin envíos, lo primero es la dirección; con envíos, los paquetes. */}
                <section className={active.length || coming.length ? '' : 'order-2 lg:order-1'}>
                    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/15">
                        <h2 className="font-display text-xl font-bold tracking-[-0.01em]">{t('En camino')}</h2>
                        <Link to="/client/packages" className="text-sm text-text-muted hover:text-white transition-colors">{t('Ver todos')}</Link>
                    </div>
                    {active.length === 0 ? (
                        <p className="py-8 text-text-muted max-w-[44ch]">
                            {t('Cuando una compra llegue a nuestra bodega en Miami, la verás aquí y podrás seguirla hasta Panamá.')}
                        </p>
                    ) : (
                        <ul className="divide-y divide-white/[0.07]">
                            {active.map(pkg => <PackageRow key={pkg.id} pkg={pkg} />)}
                        </ul>
                    )}
                    {delivered > 0 && (
                        <Link to="/client/packages?status=Entregado" className="block pt-4 border-t border-white/[0.07] text-sm text-text-muted hover:text-white transition-colors">
                            {t(delivered === 1 ? 'Un paquete entregado. Ver historial' : '{n} paquetes entregados. Ver historial', { n: delivered })}
                        </Link>
                    )}
                    {profile?.customer_id && <CarrierTracking profile={profile} alerts={coming} configured={configured} onChange={loadPrealerts} />}
                </section>

                <aside className={`lg:sticky lg:top-24 ${active.length || coming.length ? '' : 'order-1 lg:order-2'}`}>
                    <h2 className="font-display text-xl font-bold tracking-[-0.01em]">{t('Tu dirección en Miami')}</h2>
                    <p className="text-sm text-text-muted mt-1 mb-5">{t('Úsala como Shipping Address, con tu nombre y casillero tal cual.')}</p>
                    <ShippingLabel name={name} locker={locker || 'BOXU'} />
                    <button onClick={copy} className={`mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-colors ${copied ? 'bg-success text-[#03240f]' : 'bg-primary hover:bg-primary-glow text-snow'}`}>
                        {copied ? <><Check size={17} /> {t('Dirección copiada')}</> : <><Copy size={17} /> {t('Copiar dirección')}</>}
                    </button>
                </aside>
            </div>
        </div>
    );
};

export default ClientDashboard;
