import React, { useState, useEffect, useRef } from 'react';
import { ScanBarcode, Loader2, CheckCircle2, AlertTriangle, User } from 'lucide-react';
import { createPackage, updatePackage, fetchCustomers, findPackageByTracking, findPrealert } from '../../data/supabaseData';
import { PACKAGE_STATUSES, STATUS_STYLES } from '../../config/business';
import { notifyDataChanged } from '../../components/AdminModal';
import { useAuth } from '../../context/AuthContext';
import { normalizeTracking, normalizeLocker, beep } from '../../utils/scan';

// Recepción en bodega con pistola de código de barras.
// La pistola funciona como teclado: escribe el código y manda Enter. Flujo:
// guía (pistola) → casillero → peso → Enter guarda y vuelve a la guía.
// Modo "Cambiar estado": eliges el estado y cada guía escaneada se actualiza al instante.
const big = 'w-full bg-white/[0.04] border border-white/10 rounded-2xl px-5 py-4 text-white text-xl placeholder-white/25 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20';

const Reception = () => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [customers, setCustomers] = useState([]);
    const [tracking, setTracking] = useState('');
    const [locker, setLocker] = useState('');
    const [weight, setWeight] = useState('');
    const [description, setDescription] = useState('');
    const [step, setStep] = useState('tracking'); // tracking | details
    const [busy, setBusy] = useState(false);
    const [msg, setMsg] = useState(null); // { ok, text }
    const [session, setSession] = useState([]);
    const [mode, setMode] = useState('receive'); // receive | status
    const [target, setTarget] = useState(PACKAGE_STATUSES[1]);
    const [moved, setMoved] = useState([]);
    const trackingRef = useRef(null);
    const lockerRef = useRef(null);
    const weightRef = useRef(null);

    useEffect(() => { if (companyId) fetchCustomers(companyId).then(setCustomers); }, [companyId]);
    useEffect(() => { (step === 'tracking' ? trackingRef : lockerRef).current?.focus(); }, [step, mode, target]);

    const lockerId = normalizeLocker(locker);
    const customer = lockerId ? customers.find(c => c.locker_id === lockerId) : null;
    const lockerUnknown = Boolean(lockerId) && !customer;

    const fail = (text) => { beep(false); setMsg({ ok: false, text }); };

    const onScan = async (e) => {
        e.preventDefault();
        const code = normalizeTracking(tracking);
        if (code.length < 6) return fail('Código muy corto. Vuelve a escanear.');
        setBusy(true);
        try {
            const existing = await findPackageByTracking(code);
            if (mode === 'status') return await move(code, existing);
            if (existing) {
                setTracking('');
                return fail(`${code} ya está registrado (${existing.status}${existing.customers ? ` · ${existing.customers.locker_id} ${existing.customers.name}` : ''}).`);
            }
            const pre = await findPrealert(code);
            setTracking(code);
            setLocker(pre?.customers?.locker_id ?? '');
            setDescription(pre?.description ?? '');
            setMsg(pre ? { ok: true, text: `Prealertado por ${pre.customers?.locker_id}. Revisa y pon el peso.` } : null);
            setStep('details');
        } catch {
            fail('Sin conexión con la base de datos. Intenta de nuevo.');
        } finally {
            setBusy(false);
        }
    };

    const move = async (code, pkg) => {
        setTracking('');
        if (!pkg) return fail(`${code} no está registrado. Recíbelo primero.`);
        const who = pkg.customers ? ` · ${pkg.customers.locker_id} ${pkg.customers.name}` : '';
        if (pkg.status === target) return fail(`${code} ya está en "${target}"${who}.`);
        await updatePackage(pkg.id, { status: target });
        beep(true);
        setMoved(m => [{ tracking: code, from: pkg.status, to: target, who: pkg.customers, at: new Date() }, ...m]);
        setMsg({ ok: true, text: `${code} → ${target}${who}.` });
        notifyDataChanged();
    };

    const switchMode = (m) => { setMsg(null); reset(); setMode(m); };

    const reset = () => {
        setTracking(''); setLocker(''); setWeight(''); setDescription('');
        setStep('tracking');
    };

    const onSave = async (e) => {
        e.preventDefault();
        if (lockerUnknown) return fail(`No existe el casillero ${lockerId}.`);
        setBusy(true);
        try {
            await createPackage(companyId, { trackingId: tracking, customerId: customer?.id ?? null, weight, description: description.trim() || null, status: 'En Miami' });
            beep(true);
            setSession(s => [{ tracking, weight, customer, at: new Date() }, ...s]);
            setMsg({ ok: true, text: `${tracking} guardado${customer ? ` para ${customer.name}` : ' sin casillero'}.` });
            notifyDataChanged();
            reset();
        } catch (err) {
            fail(err.code === '23505' ? 'Esa guía ya fue registrada.' : 'No se pudo guardar. Intenta de nuevo.');
        } finally {
            setBusy(false);
        }
    };

    // Enter en casillero salta al peso en vez de guardar.
    const lockerKey = (e) => { if (e.key === 'Enter') { e.preventDefault(); weightRef.current?.focus(); } };
    const escape = (e) => { if (e.key === 'Escape') { setMsg(null); reset(); } };

    const totalLb = session.reduce((s, p) => s + Number(p.weight || 0), 0);

    return (
        <div className="space-y-6 max-w-3xl" onKeyDown={escape}>
            <div>
                <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3"><ScanBarcode className="text-primary" /> Recepción</h1>
                <p className="text-text-muted">Escanea la guía con la pistola. Enter avanza, Esc cancela.</p>
            </div>

            <div role="tablist" className="inline-flex p-1 rounded-2xl bg-white/[0.04] border border-white/10">
                {[['receive', 'Recibir en Miami'], ['status', 'Cambiar estado']].map(([m, label]) => (
                    <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => switchMode(m)}
                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${mode === m ? 'bg-primary text-snow' : 'text-text-muted hover:text-white'}`}>{label}</button>
                ))}
            </div>

            {mode === 'status' && (
                <fieldset>
                    <legend className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">Pasar a</legend>
                    <div className="flex flex-wrap gap-2">
                        {PACKAGE_STATUSES.map(st => (
                            <button key={st} type="button" aria-pressed={target === st} onClick={() => { setMsg(null); setTarget(st); }}
                                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${target === st ? STATUS_STYLES[st] + ' ring-2 ring-primary/60' : 'border-white/10 text-text-muted hover:text-white'}`}>{st}</button>
                        ))}
                    </div>
                </fieldset>
            )}

            {msg && (
                <p role={msg.ok ? 'status' : 'alert'} className={`flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-medium border ${msg.ok ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-danger/10 border-danger/20 text-danger'}`}>
                    {msg.ok ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />} {msg.text}
                </p>
            )}

            {step === 'tracking' ? (
                <form onSubmit={onScan} className="bg-surface-sunken border border-white/10 rounded-2xl p-6">
                    <label htmlFor="scan-tracking" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">Número de guía</label>
                    <div className="relative">
                        <input id="scan-tracking" ref={trackingRef} value={tracking} onChange={e => setTracking(e.target.value)} readOnly={busy}
                            autoComplete="off" spellCheck={false} placeholder="Esperando escaneo…" className={`${big} font-mono uppercase placeholder:normal-case`} />
                        {busy && <Loader2 className="absolute right-5 top-1/2 -translate-y-1/2 animate-spin text-primary" />}
                    </div>
                    <p className="text-xs text-text-muted mt-3">{mode === 'status' ? `Cada guía que escanees pasa a "${target}" al instante.` : 'Si la etiqueta no se lee, escribe la guía a mano y presiona Enter.'}</p>
                </form>
            ) : (
                <form onSubmit={onSave} className="bg-surface-sunken border border-white/10 rounded-2xl p-6 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xl text-white break-all">{tracking}</span>
                        <button type="button" onClick={reset} className="text-sm text-text-muted hover:text-white shrink-0">Cambiar guía</button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="scan-locker" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">Casillero</label>
                            <input id="scan-locker" ref={lockerRef} value={locker} onChange={e => setLocker(e.target.value)} onKeyDown={lockerKey}
                                autoComplete="off" inputMode="numeric" placeholder="2001" className={`${big} font-mono`} />
                        </div>
                        <div>
                            <label htmlFor="scan-weight" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">Peso (lb)</label>
                            <input id="scan-weight" ref={weightRef} type="number" step="0.01" min="0.01" required value={weight} onChange={e => setWeight(e.target.value)}
                                inputMode="decimal" placeholder="0.00" className={big} />
                        </div>
                    </div>

                    <div className={`rounded-2xl px-5 py-4 flex items-center gap-3 border ${customer ? 'bg-primary/10 border-primary/30' : lockerUnknown ? 'bg-danger/10 border-danger/20' : 'bg-white/[0.02] border-white/10'}`}>
                        <User size={20} className={customer ? 'text-primary' : 'text-text-muted'} />
                        {customer ? (
                            <div>
                                <p className="text-white font-bold text-lg">{customer.name}</p>
                                <p className="text-sm text-text-muted">{customer.locker_id}{customer.phone ? ` · ${customer.phone}` : ''}</p>
                            </div>
                        ) : (
                            <p className={lockerUnknown ? 'text-danger' : 'text-text-muted'}>
                                {lockerUnknown ? `No existe el casillero ${lockerId}.` : 'Sin casillero: se guarda sin asignar y lo asignas después desde Paquetes.'}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="scan-desc" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">Contenido (opcional)</label>
                        <input id="scan-desc" value={description} onChange={e => setDescription(e.target.value)} placeholder="Ej. zapatos, laptop…" className={`${big} text-base py-3`} />
                    </div>

                    <button type="submit" disabled={busy || lockerUnknown} className="w-full py-4 rounded-2xl bg-primary hover:bg-primary-glow text-snow text-lg font-bold flex items-center justify-center gap-2 disabled:opacity-50">
                        {busy ? <Loader2 className="animate-spin" /> : 'Guardar  ·  Enter'}
                    </button>
                </form>
            )}

            {mode === 'status' && moved.length > 0 && (
                <section className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                    <h2 className="px-5 py-4 border-b border-white/10 text-white font-bold flex justify-between">
                        <span>Actualizados en esta sesión</span>
                        <span className="text-text-muted font-normal">{moved.length} {moved.length === 1 ? 'paquete' : 'paquetes'}</span>
                    </h2>
                    <ul className="divide-y divide-white/5 max-h-80 overflow-y-auto">
                        {moved.map(p => (
                            <li key={p.tracking + p.at.getTime()} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                                <span className="font-mono text-white truncate">{p.tracking}</span>
                                <span className="text-text-muted shrink-0">{p.who ? `${p.who.locker_id} · ` : ''}{p.from} → <span className="text-white">{p.to}</span> · {p.at.toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit' })}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {mode === 'receive' && session.length > 0 && (
                <section className="bg-surface-sunken border border-white/10 rounded-2xl overflow-hidden">
                    <h2 className="px-5 py-4 border-b border-white/10 text-white font-bold flex justify-between">
                        <span>Recibidos en esta sesión</span>
                        <span className="text-text-muted font-normal">{session.length} {session.length === 1 ? 'paquete' : 'paquetes'} · {totalLb.toFixed(2)} lb</span>
                    </h2>
                    <ul className="divide-y divide-white/5 max-h-80 overflow-y-auto">
                        {session.map(p => (
                            <li key={p.tracking} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                                <span className="font-mono text-white truncate">{p.tracking}</span>
                                <span className="text-text-muted shrink-0">{p.customer ? `${p.customer.locker_id} · ${p.customer.name}` : 'Sin asignar'} · {p.weight} lb · {p.at.toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit' })}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
};

export default Reception;
