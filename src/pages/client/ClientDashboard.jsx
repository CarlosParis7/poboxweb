import { useState, useEffect } from 'react';
import { Copy, Check, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchPackages, fetchInvoices } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';
import { PACKAGE_STATUSES, addressText } from '../../config/business';
import ShippingLabel from '../../components/ShippingLabel';
import { showLocker } from '../../utils/scan';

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
    const at = PACKAGE_STATUSES.indexOf(pkg.status);
    const ready = pkg.status === 'Listo para Retiro';
    return (
        <li>
            <Link to={`/client/packages?q=${encodeURIComponent(pkg.id)}`} className="block py-5 group">
                <div className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold truncate group-hover:text-primary transition-colors">{pkg.description || 'Paquete'}</p>
                    <p className="text-sm text-text-faint shrink-0">{pkg.weight}</p>
                </div>
                <p className="text-xs text-text-faint font-mono truncate mt-0.5">{pkg.id}</p>

                <div className="mt-4 grid grid-cols-5 gap-1.5" role="img" aria-label={`Etapa ${at + 1} de 5: ${pkg.status}`}>
                    {SHORT.map((s, i) => (
                        <div key={s}>
                            <div className={`h-1.5 rounded-full ${i <= at ? (ready ? 'bg-success' : 'bg-primary') : 'bg-white/10'}`} />
                            <p className={`hidden sm:block mt-2 text-xs ${i === at ? 'text-white font-semibold' : 'text-text-faint'}`}>{s}</p>
                        </div>
                    ))}
                </div>
                <p className={`mt-3 text-sm font-medium ${ready ? 'text-success' : 'text-text-muted'}`}>{STEP_HINT[pkg.status] || pkg.status}</p>
            </Link>
        </li>
    );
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

    const active = packages.filter(p => p.status !== 'Entregado');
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
        ? `${ready === 1 ? 'Tienes un paquete listo' : `Tienes ${ready} paquetes listos`} para retirar.`
        : active.length
            ? `${active.length === 1 ? 'Tienes un envío' : `Tienes ${active.length} envíos`} en camino.`
            : 'No tienes envíos en camino. Tu dirección está lista para tu próxima compra.';

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-[2.25rem] md:text-[2.75rem] font-extrabold leading-none tracking-[-0.03em]">Hola, {name.split(' ')[0]}</h1>
            <p className="text-text-muted text-lg mt-3">{summary}</p>

            {pending.length > 0 && (
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-amber-400/10 border border-amber-400/25 px-5 py-4">
                    <p className="text-amber-100">
                        Tienes <b className="text-white">${pendingTotal.toFixed(2)}</b> por pagar en {pending.length === 1 ? 'una factura' : `${pending.length} facturas`}.
                    </p>
                    <Link to="/client/invoices" className="shrink-0 text-center bg-amber-300 hover:bg-amber-200 text-[#2a1a00] font-bold text-sm px-5 py-2.5 rounded-xl transition-colors">
                        Ver y pagar
                    </Link>
                </div>
            )}

            <div className="mt-10 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-12 lg:gap-14 items-start">
                {/* Sin envíos, lo primero es la dirección; con envíos, los paquetes. */}
                <section className={active.length ? '' : 'order-2 lg:order-1'}>
                    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/15">
                        <h2 className="font-display text-xl font-bold tracking-[-0.01em]">En camino</h2>
                        <Link to="/client/packages" className="text-sm text-text-muted hover:text-white transition-colors">Ver todos</Link>
                    </div>
                    {active.length === 0 ? (
                        <p className="py-8 text-text-muted max-w-[44ch]">
                            Cuando una compra llegue a nuestra bodega en Miami, la verás aquí y podrás seguirla hasta Panamá.
                        </p>
                    ) : (
                        <ul className="divide-y divide-white/[0.07]">
                            {active.map(pkg => <PackageRow key={pkg.id} pkg={pkg} />)}
                        </ul>
                    )}
                    {delivered > 0 && (
                        <Link to="/client/packages?status=Entregado" className="block pt-4 border-t border-white/[0.07] text-sm text-text-muted hover:text-white transition-colors">
                            {delivered === 1 ? 'Un paquete entregado' : `${delivered} paquetes entregados`}. Ver historial
                        </Link>
                    )}
                </section>

                <aside className={`lg:sticky lg:top-24 ${active.length ? '' : 'order-1 lg:order-2'}`}>
                    <h2 className="font-display text-xl font-bold tracking-[-0.01em]">Tu dirección en Miami</h2>
                    <p className="text-sm text-text-muted mt-1 mb-5">Úsala como Shipping Address, con tu nombre y casillero tal cual.</p>
                    <ShippingLabel name={name} locker={locker || 'BOXU'} />
                    <button onClick={copy} className={`mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-colors ${copied ? 'bg-success text-[#03240f]' : 'bg-primary hover:bg-primary-glow text-white'}`}>
                        {copied ? <><Check size={17} /> Dirección copiada</> : <><Copy size={17} /> Copiar dirección</>}
                    </button>
                </aside>
            </div>
        </div>
    );
};

export default ClientDashboard;
