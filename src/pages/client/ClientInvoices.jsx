import React, { useState, useEffect } from 'react';
import { FileText, Download, CreditCard, ChevronDown, Loader2 } from 'lucide-react';
import { fetchInvoices, reportPayment } from '../../data/supabaseData';
import { generateInvoicePDF } from '../../utils/invoiceGenerator';
import { whatsappUrl, BILLING } from '../../config/business';
import { useAuth } from '../../context/AuthContext';
import { showLocker } from '../../utils/scan';
import { useT } from '../../i18n/prefs';

// Pagar: con Yappy (si está configurado) o coordinando por WhatsApp; luego el cliente avisa "Ya pagué".
const PayBox = ({ inv, onReported }) => {
    const [method, setMethod] = useState(BILLING.yappy ? 'Yappy' : 'Transferencia');
    const [ref, setRef] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState('');
    const t = useT();
    const copy = (v) => { navigator.clipboard?.writeText(v); setCopied(v); setTimeout(() => setCopied(''), 1500); };

    if (inv.payment_reported_at) {
        return <p className="mt-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 text-sm text-emerald-200">{t('Recibimos tu aviso de pago. Lo confirmamos en cuanto lo veamos reflejado.')}</p>;
    }

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true); setError('');
        try {
            if (await reportPayment(inv._uuid, method, ref)) onReported(inv._uuid, method, ref);
            else setError(t('Esta factura ya no admite avisos de pago.'));
        } catch { setError(t('No se pudo enviar. Intenta de nuevo.')); }
        finally { setBusy(false); }
    };

    const chip = 'px-2 py-0.5 rounded-md bg-white/10 text-white font-semibold hover:bg-white/15';
    return (
        <div className="mt-4 rounded-xl border border-white/10 p-5">
            {BILLING.yappy ? (
                <p className="text-sm text-text-muted leading-relaxed">
                    {t('Paga con Yappy a')} <button type="button" onClick={() => copy(BILLING.yappy)} className={chip}>{copied === BILLING.yappy ? t('Copiado') : BILLING.yappy}</button>{' '}
                    {t('el monto de')} <button type="button" onClick={() => copy(Number(inv.amount_raw).toFixed(2))} className={chip}>{inv.amount}</button>{' '}
                    {t('y escribe')} <b className="text-white font-mono">{inv.id}</b> {t('en el mensaje. Luego avísanos aquí.')}
                </p>
            ) : (
                <p className="text-sm text-text-muted">{t('Coordina el pago por WhatsApp y, cuando pagues, avísanos aquí.')}</p>
            )}
            <form onSubmit={submit} className="mt-4 grid sm:grid-cols-[auto_minmax(0,1fr)_auto] gap-2">
                <label className="sr-only" htmlFor={`m-${inv._uuid}`}>{t('Método')}</label>
                <select id={`m-${inv._uuid}`} value={method} onChange={e => setMethod(e.target.value)}
                    className="bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-primary">
                    {['Yappy', 'Transferencia', 'Otro'].map(m => <option key={m} value={m} className="bg-surface-sunken">{t(m)}</option>)}
                </select>
                <label className="sr-only" htmlFor={`r-${inv._uuid}`}>{t('Número de referencia (opcional)')}</label>
                <input id={`r-${inv._uuid}`} value={ref} onChange={e => setRef(e.target.value)} maxLength={60} placeholder={t('Referencia o comprobante (opcional)')}
                    className="min-w-0 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary" />
                <button disabled={busy} className="inline-flex items-center justify-center gap-2 bg-success hover:brightness-110 disabled:opacity-60 text-[#03240f] font-bold text-sm px-5 py-2.5 rounded-xl">
                    {busy && <Loader2 size={16} className="animate-spin" />} {t('Ya pagué')}
                </button>
            </form>
            {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
        </div>
    );
};

const ClientInvoices = () => {
    const { profile } = useAuth();
    const t = useT();
    const companyId = profile?.company_id;
    const [clientInvoices, setClientInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        if (companyId) {
            loadData();
        } else {
            setLoading(false); // cuenta aún sin vincular: estado vacío
        }
    }, [companyId]);

    const loadData = async () => {
        setLoading(true);
        const allInvoices = await fetchInvoices(companyId);
        // RLS: el cliente solo recibe sus facturas, con sus líneas reales.
        setClientInvoices(allInvoices);
        setLoading(false);
    };

    const markReported = (uuid, method, ref) => setClientInvoices(list => list.map(i =>
        i._uuid === uuid ? { ...i, payment_reported_at: new Date().toISOString(), payment_method: method, payment_ref: ref } : i));

    // ponytail: pago coordinado por WhatsApp (Yappy/transferencia); pasarela en línea cuando haya backend.
    const payUrl = (inv) => whatsappUrl(
        t('Hola, quiero pagar la factura {id} por {amount}. Mi casillero es {locker}.', { id: inv.id, amount: inv.amount, locker: showLocker(profile?.locker_id) || '' })
    );

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-white tracking-tight">{t('Mis Facturas')}</h1>
            <p className="text-gray-400 mt-2">{t('Revisa el detalle de tus cargos, descarga el PDF y coordina tu pago.')}</p>

            <div className="space-y-4 pt-4">
                {clientInvoices.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 border border-dashed border-white/10 rounded-2xl">
                        {t('No tienes facturas generadas.')}
                    </div>
                ) : clientInvoices.map((inv) => (
                    <div key={inv.id} className="bg-surface-well rounded-2xl overflow-hidden transition-all border border-white/5 hover:border-white/10 hover:shadow-lg">
                        {/* Header */}
                        <div
                            className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                            onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${inv.status === 'Pagada' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white font-mono">{inv.id}</h3>
                                    <p className="text-sm text-gray-400">{inv.date}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 justify-between md:justify-end">
                                <div className="text-right">
                                    <p className={`text-xl font-bold ${inv.status === 'Pagada' ? 'text-white' : 'text-white'}`}>{inv.amount}</p>
                                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${inv.status === 'Pagada' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 'text-amber-400 border-amber-500/20 bg-amber-500/10'}`}>
                                        {t(inv.status)}
                                    </span>
                                </div>
                                <ChevronDown className={`text-gray-500 transition-transform ${expandedId === inv.id ? 'rotate-180' : ''}`} />
                            </div>
                        </div>

                        {/* Expanded Content */}
                        {expandedId === inv.id && (
                            <div className="px-6 pb-6 pt-2 bg-white/[0.02] border-t border-white/5 animate-in slide-in-from-top-2 duration-300">
                                <div className="space-y-3 mb-6">
                                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">{t('Detalle de cargos')}</h4>
                                    {inv.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span className="text-gray-300">{item.desc}</span>
                                            <span className="text-white font-medium">${item.val.toFixed(2)}</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between text-base pt-3 border-t border-white/10 mt-2">
                                        <span className="text-white font-bold">{t('Total a pagar')}</span>
                                        <span className="text-primary font-bold text-lg">{inv.amount}</span>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); generateInvoicePDF({ ...inv, client: profile?.name || inv.client }); }}
                                        className="flex-1 py-3 my-2 rounded-xl bg-surface-raised hover:bg-white/10 border border-white/10 text-white font-medium transition-colors flex items-center justify-center gap-2">
                                        <Download size={18} />
                                        <span className="hidden sm:inline">{t('Descargar PDF')}</span>
                                    </button>

                                    {inv.status !== 'Pagada' && !BILLING.yappy && (
                                        <a
                                            href={payUrl(inv)}
                                            target="_blank"
                                            rel="noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex-[2] py-3 my-2 rounded-xl bg-primary hover:bg-primary-glow text-snow font-bold shadow-[0_0_20px_rgba(23,126,249,0.3)] transition-all flex items-center justify-center gap-2"
                                        >
                                            <CreditCard size={18} />
                                            {t('Pagar por WhatsApp')}
                                        </a>
                                    )}
                                </div>
                                {['Pendiente', 'Vencida'].includes(inv.status) && <PayBox inv={inv} onReported={markReported} />}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ClientInvoices;
