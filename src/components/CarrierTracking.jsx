import { useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { createPrealert, deletePrealert } from '../data/supabaseData';
import { normalizeTracking } from '../utils/scan';
import { usePrefs } from '../i18n/prefs';

// Estados de 17TRACK → texto y etapa (0 guía creada, 1 en camino, 2 en reparto, 3 en Miami).
const STATUS = {
    NotFound: ['Esperando datos del transportista', 0],
    InfoReceived: ['La tienda creó la guía', 0],
    InTransit: ['En camino a Miami', 1],
    AvailableForPickup: ['En un punto de retiro del transportista', 1],
    Exception: ['El transportista reporta un problema', 1],
    Expired: ['Sin movimientos recientes', 1],
    OutForDelivery: ['Sale hoy hacia nuestra bodega', 2],
    DeliveryFailure: ['Intento de entrega fallido', 2],
    Delivered: ['Entregado en nuestra bodega. Lo estamos registrando', 3],
};
const STEPS = ['Guía creada', 'En camino', 'En reparto', 'En Miami'];
const when = (iso, locale) => {
    const d = iso && new Date(iso);
    return d && !isNaN(d) ? d.toLocaleString(locale, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '';
};

const AlertRow = ({ alert, configured, onRemove }) => {
    const { t, locale } = usePrefs();
    const [raw, at] = STATUS[alert.carrier_status] || [configured === false
        ? 'Avisado. Lo registramos en cuanto llegue a Miami'
        : 'Consultando al transportista…', -1];
    const label = t(raw);
    const tone = alert.carrier_status === 'Delivered' ? 'text-success'
        : ['Exception', 'DeliveryFailure'].includes(alert.carrier_status) ? 'text-danger' : 'text-text-muted';
    const [last, ...rest] = alert.carrier_events || [];

    return (
        <li className="py-5">
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="font-semibold truncate">{alert.description || t('Compra avisada')}</p>
                    <p className="text-xs text-text-faint font-mono truncate mt-0.5">
                        {alert.carrier ? `${alert.carrier} ` : ''}{alert.tracking_number}
                    </p>
                </div>
                <button onClick={() => onRemove(alert.id)} aria-label={t('Quitar {x}', { x: alert.tracking_number })}
                    className="shrink-0 p-1.5 -m-1.5 rounded-lg text-text-faint hover:text-white hover:bg-white/5 transition-colors">
                    <X size={16} />
                </button>
            </div>

            {at >= 0 && (
                <div className="mt-4 grid grid-cols-4 gap-1.5" role="img" aria-label={t('Etapa {n} de 4: {s}', { n: at + 1, s: label })}>
                    {STEPS.map((s, i) => (
                        <div key={s}>
                            <div className={`h-1.5 rounded-full ${i <= at ? (at === 3 ? 'bg-success' : 'bg-primary') : 'bg-white/10'}`} />
                            <p className={`hidden sm:block mt-2 text-xs ${i === at ? 'text-white font-semibold' : 'text-text-faint'}`}>{t(s)}</p>
                        </div>
                    ))}
                </div>
            )}
            <p className={`mt-3 text-sm font-medium ${tone}`}>{label}</p>

            {last && (
                <details className="mt-2 group">
                    <summary className="cursor-pointer list-none text-sm text-text-muted">
                        <span className="text-white/85">{last.description}</span>
                        {last.location && <>, {last.location}</>}
                        <span className="text-text-faint"> {when(last.time, locale)}</span>
                        {rest.length > 0 && <span className="ml-2 text-primary group-open:hidden">{t('Ver historial')}</span>}
                    </summary>
                    {rest.length > 0 && (
                        <ol className="mt-3 ml-1 border-l border-white/10 pl-4 space-y-3">
                            {rest.map((e, i) => (
                                <li key={i} className="text-sm">
                                    <p className="text-text-muted">{e.description}{e.location && <>, {e.location}</>}</p>
                                    <p className="text-xs text-text-faint">{when(e.time, locale)}</p>
                                </li>
                            ))}
                        </ol>
                    )}
                </details>
            )}
        </li>
    );
};

// Prealertas del cliente: avisa la guía de su compra y la sigue con el transportista hasta Miami.
const CarrierTracking = ({ profile, alerts, configured, onChange }) => {
    const [tracking, setTracking] = useState('');
    const [description, setDescription] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const { t } = usePrefs();

    const submit = async (e) => {
        e.preventDefault();
        const code = normalizeTracking(tracking);
        if (code.length < 6) return setError(t('Revisa el número de guía: parece incompleto.'));
        setBusy(true);
        setError('');
        try {
            await createPrealert(profile, { tracking: code, description: description.trim() });
            setTracking('');
            setDescription('');
            await onChange(true);
        } catch (err) {
            setError(t(err.code === '23505' ? 'Ya avisaste esa guía.' : 'No se pudo guardar. Intenta de nuevo.'));
        } finally {
            setBusy(false);
        }
    };

    const remove = async (id) => {
        await deletePrealert(id).catch(() => {});
        onChange(false);
    };

    const field = 'min-w-0 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20';

    return (
        <section className="mt-12">
            <div className="pb-3 border-b border-white/15">
                <h2 className="font-display text-xl font-bold tracking-[-0.01em]">{t('Por llegar a Miami')}</h2>
            </div>
            <p className="pt-4 text-sm text-text-muted max-w-[56ch]">
                {t('Pega el número de guía que te dio la tienda y sigue tu compra con el transportista hasta nuestra bodega.')}
            </p>
            <form onSubmit={submit} className="mt-4 grid sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] gap-2">
                <label className="sr-only" htmlFor="pre-tracking">{t('Número de guía')}</label>
                <input id="pre-tracking" value={tracking} onChange={e => setTracking(e.target.value)} placeholder={t('Número de guía')}
                    autoComplete="off" spellCheck={false} maxLength={40} className={`${field} font-mono`} />
                <label className="sr-only" htmlFor="pre-desc">{t('Qué compraste (opcional)')}</label>
                <input id="pre-desc" value={description} onChange={e => setDescription(e.target.value)} placeholder={t('Qué compraste (opcional)')}
                    maxLength={120} className={field} />
                <button disabled={busy} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-glow disabled:opacity-60 text-snow font-semibold text-sm px-5 py-3 rounded-xl transition-colors">
                    {busy && <Loader2 size={16} className="animate-spin" />} {t('Avisar')}
                </button>
            </form>
            {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}

            {alerts.length > 0 && (
                <ul className="mt-2 divide-y divide-white/[0.07]">
                    {alerts.map(a => <AlertRow key={a.id} alert={a} configured={configured} onRemove={remove} />)}
                </ul>
            )}
        </section>
    );
};

export default CarrierTracking;
