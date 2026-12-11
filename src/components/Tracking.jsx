import { useState } from 'react';
import { Search, Package, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { supabase } from '../config/supabase';
import { PACKAGE_STATUSES } from '../config/business';
import { usePrefs } from '../i18n/prefs';

const STEP_PLACE = {
    'En Miami': 'Bodega Miami, FL',
    'En Tránsito': 'Vuelo Miami → Panamá',
    'En Aduana': 'Aduana de Panamá',
    'Listo para Retiro': 'Sucursal Panamá',
    'Entregado': 'Entregado al cliente',
};
const fmt = (ts, locale) => new Date(ts).toLocaleString(locale, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

const Tracking = () => {
    const [trackingId, setTrackingId] = useState('');
    const [result, setResult] = useState(null); // null | 'loading' | 'found' | 'not-found' | 'error'
    const [shipmentData, setShipmentData] = useState(null);
    const { t, locale } = usePrefs();

    const handleSearch = async (e) => {
        e.preventDefault();
        const id = trackingId.trim();
        if (id.length < 6) return setResult('not-found');
        setResult('loading');
        const { data, error } = await supabase.rpc('track_package', { p_tracking: id });
        if (error) return setResult('error');
        const pkg = data?.[0];
        if (!pkg) return setResult('not-found');
        const current = PACKAGE_STATUSES.indexOf(pkg.status);
        setShipmentData({
            id: pkg.tracking_number,
            status: pkg.status,
            history: PACKAGE_STATUSES.map((step, idx) => ({
                event: step,
                location: STEP_PLACE[step],
                done: idx <= current,
                date: idx === 0 ? fmt(pkg.received_at, locale) : idx === current ? t('Actualizado {d}', { d: fmt(pkg.updated_at, locale) }) : t(idx < current ? 'Completado' : 'Pendiente'),
            })),
        });
        setResult('found');
    };

    return (
        <section id="rastreo" className="py-20 md:py-28 relative">

            <div className="container mx-auto px-6 md:px-4 max-w-7xl grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-20">
                <div>
                    <h2 className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em]">{t('Rastrea tu paquete')}</h2>
                    <p className="mt-5 text-text-muted text-lg max-w-[38ch]">
                        {t('Escribe el tracking que te dio la tienda. Aparece aquí desde que el paquete entra a nuestra bodega en Miami.')}
                    </p>
                </div>

                <div>
                <form onSubmit={handleSearch} role="search" className="flex flex-col sm:flex-row gap-3 mb-8">
                    <input
                        type="text"
                        aria-label={t('Número de tracking')}
                        placeholder={t('Ej. {x}', { x: '1Z999AA10123456784' })}
                        className="flex-1 min-w-0 bg-white/[0.04] border border-white/15 rounded-xl text-white px-5 py-4 focus:outline-none focus:border-primary placeholder-white/30 placeholder:normal-case text-base uppercase"
                        value={trackingId}
                        onChange={(e) => setTrackingId(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-primary hover:bg-primary-glow text-snow px-7 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 shrink-0"
                    >
                        <Search className="w-5 h-5" />
                        {result === 'loading' ? t('Buscando…') : t('Rastrear')}
                    </button>
                </form>

                {/* Results */}
                {result === 'not-found' && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center animate-in fade-in zoom-in-95">
                        <AlertTriangle className="mx-auto text-red-400 mb-2" size={32} />
                        <h3 className="text-xl font-bold text-white mb-1">{t('Guía no encontrada')}</h3>
                        <p className="text-text-muted">{t('Verifica el número. Si tu paquete aún no llega a nuestra bodega de Miami, todavía no aparecerá.')}</p>
                    </div>
                )}

                {result === 'error' && (
                    <div role="alert" className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center">
                        <h3 className="text-xl font-bold text-white mb-1">{t('No pudimos consultar el rastreo')}</h3>
                        <p className="text-text-muted">{t('Revisa tu conexión e inténtalo de nuevo.')}</p>
                    </div>
                )}

                {result === 'found' && shipmentData && (
                    <div className="glass-card rounded-3xl overflow-hidden animate-in fade-in zoom-in-95">
                        <div className="p-6 border-b border-white/10 flex flex-wrap justify-between items-center gap-4 bg-white/5">
                            <div>
                                <span className="text-text-muted text-sm block">Tracking</span>
                                <span className="text-2xl font-mono font-bold text-white">{shipmentData.id}</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full border border-primary/20">
                                <Package size={18} className="text-primary" />
                                <span className="text-primary font-bold text-sm">{t(shipmentData.status)}</span>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="relative">
                                {/* Timeline Line */}
                                <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-white/10" />

                                <div className="space-y-8">
                                    {shipmentData.history.map((step, idx) => (
                                        <div key={idx} className="relative flex gap-6">
                                            <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-4 border-surface-sunken ${step.done ? 'bg-primary text-snow' : 'bg-surface border-white/20 text-white/20'}`}>
                                                {step.done ? <CheckCircle size={18} /> : <Clock size={18} />}
                                            </div>
                                            <div className={`${step.done ? 'opacity-100' : 'opacity-40'}`}>
                                                <h4 className="text-white font-bold text-lg">{t(step.event)}</h4>
                                                <p className="text-text-muted text-sm">{t(step.location)}</p>
                                                <p className="text-xs text-primary/80 mt-1">{step.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                </div>
            </div>
        </section>
    );
};

export default Tracking;
