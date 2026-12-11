import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { fetchDeliveryAddresses, saveDeliveryAddress, deleteDeliveryAddress, updateMyProfile } from '../../data/supabaseData';
import { input, btnPrimary, btnGhost, linkBtn, Label, Note, Section } from './ui';
import { useT } from '../../i18n/prefs';

const PROVINCES = ['Panamá', 'Panamá Oeste', 'Colón', 'Coclé', 'Chiriquí', 'Herrera', 'Los Santos', 'Veraguas', 'Bocas del Toro', 'Darién',
    'Guna Yala', 'Emberá-Wounaan', 'Ngäbe-Buglé', 'Naso Tjër Di'];

const AddressForm = ({ initial, onCancel, onSave }) => {
    const [f, setF] = useState(initial);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState(null);
    const t = useT();
    const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        if (f.address.trim().length < 5) return setMsg({ error: true, text: 'Escribe la dirección con calle, edificio o casa.' });
        setSaving(true); setMsg(null);
        try {
            await onSave({
                ...f, label: f.label.trim() || 'Casa', recipient: f.recipient.trim(), district: f.district.trim(),
                address: f.address.trim(), phone: f.phone.trim() || null, reference: f.reference.trim() || null,
            });
        } catch {
            setMsg({ error: true, text: 'No se pudo guardar la dirección.' });
            setSaving(false);
        }
    };

    return (
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('Nombre de la dirección')}>
                {['Casa', 'Oficina', 'Familia'].map((l) => (
                    <button key={l} type="button" onClick={() => setF({ ...f, label: l })}
                        className={`px-4 py-2 rounded-full border text-sm font-semibold transition-colors ${f.label === l ? 'border-primary bg-primary/15 text-white' : 'border-white/10 text-white/70 hover:text-white'}`}>
                        {t(l)}
                    </button>
                ))}
                <input aria-label={t('Otro nombre')} maxLength={40} value={['Casa', 'Oficina', 'Familia'].includes(f.label) ? '' : f.label}
                    onChange={set('label')} placeholder={t('Otro nombre')} className="w-36 bg-transparent border-b border-white/15 px-1 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <Label htmlFor="ad-recipient">Quién recibe</Label>
                    <input id="ad-recipient" required minLength={2} maxLength={80} value={f.recipient} onChange={set('recipient')} className={input} />
                </div>
                <div>
                    <Label htmlFor="ad-phone" optional>Teléfono de quien recibe</Label>
                    <input id="ad-phone" type="tel" maxLength={20} value={f.phone} onChange={set('phone')} className={input} placeholder="6123-4567" />
                </div>
                <div>
                    <Label htmlFor="ad-province">Provincia</Label>
                    <select id="ad-province" value={f.province} onChange={set('province')} className={`${input} appearance-none`}>
                        {PROVINCES.map((p) => <option key={p} className="bg-surface">{p}</option>)}
                    </select>
                </div>
                <div>
                    <Label htmlFor="ad-district">Distrito o corregimiento</Label>
                    <input id="ad-district" required minLength={2} maxLength={60} value={f.district} onChange={set('district')} className={input} placeholder="San Francisco" />
                </div>
            </div>
            <div>
                <Label htmlFor="ad-address">Dirección</Label>
                <input id="ad-address" required maxLength={200} value={f.address} onChange={set('address')} className={input} placeholder={t('Calle 74, PH Ocean View, apto 12B')} />
            </div>
            <div>
                <Label htmlFor="ad-ref" optional>Punto de referencia</Label>
                <input id="ad-ref" maxLength={200} value={f.reference} onChange={set('reference')} className={input} placeholder={t('Frente al parque, portón negro')} />
            </div>
            <label className="flex items-center gap-3 text-sm text-white/80">
                <input type="checkbox" checked={f.is_default} onChange={set('is_default')} className="h-4 w-4 accent-[#177EF9]" />
                {t('Usar como dirección principal')}
            </label>
            <div className="flex flex-wrap items-center gap-3">
                <button type="submit" disabled={saving} className={btnPrimary}>{saving && <Loader2 size={16} className="animate-spin" />} {t('Guardar dirección')}</button>
                <button type="button" onClick={onCancel} className={btnGhost}>{t('Cancelar')}</button>
                <Note msg={msg} />
            </div>
        </form>
    );
};

// "Direcciones en Panamá" y "Entrega a domicilio" comparten datos: la entrega va a la dirección principal.
const Addresses = ({ profile, onSaved }) => {
    const [list, setList] = useState(null);
    const [editing, setEditing] = useState(null); // null | 'new' | address
    const [error, setError] = useState(null);
    const [mode, setMode] = useState(profile?.delivery_mode || 'pickup');
    const t = useT();

    const load = useCallback(() => fetchDeliveryAddresses(profile.id).then(setList).catch(() => setList([])), [profile.id]);
    useEffect(() => { load(); }, [load]);

    const blank = {
        label: 'Casa', recipient: profile?.name || '', phone: profile?.phone || '', province: 'Panamá',
        district: '', address: '', reference: '', is_default: !list?.length,
    };
    const save = async (a) => { await saveDeliveryAddress(profile.id, a); setEditing(null); await load(); };
    const makeDefault = async (a) => {
        setError(null);
        try { await saveDeliveryAddress(profile.id, { id: a.id, is_default: true }); await load(); } catch { setError(t('No se pudo cambiar la principal.')); }
    };
    const remove = async (a) => {
        if (!window.confirm(t('¿Eliminar la dirección "{x}"?', { x: t(a.label) }))) return;
        setError(null);
        try { await deleteDeliveryAddress(a.id); await load(); } catch { setError(t('No se pudo eliminar.')); }
    };
    const chooseMode = async (m) => {
        const prev = mode;
        setMode(m); setError(null);
        try { await updateMyProfile(profile.id, { delivery_mode: m }); await onSaved(); } catch { setMode(prev); setError(t('No se pudo guardar cómo recibes.')); }
    };
    const main = list?.find((a) => a.is_default);

    return (
        <>
            <Section id="direcciones" title="Direcciones en Panamá" hint="A dónde llevamos tus paquetes. La principal es la que usamos para la entrega a domicilio.">
                {list === null ? <Loader2 className="animate-spin text-primary" /> : (
                    <div className="space-y-4">
                        {list.length === 0 && editing !== 'new' && <p className="text-text-muted">{t('Todavía no tienes direcciones guardadas.')}</p>}
                        {list.length > 0 && (
                            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                                {list.map((a) => editing?.id === a.id ? (
                                    <li key={a.id} className="py-4"><AddressForm initial={{ ...blank, ...a, phone: a.phone || '', reference: a.reference || '' }} onCancel={() => setEditing(null)} onSave={save} /></li>
                                ) : (
                                    <li key={a.id} className="py-4 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
                                        <div className="min-w-0 flex-1">
                                            <p className="font-semibold text-white">
                                                {t(a.label)}{a.is_default && <span className="ml-2 text-sm font-medium text-primary">{t('Principal')}</span>}
                                            </p>
                                            <p className="mt-1 text-text-muted leading-relaxed">
                                                {a.recipient}{a.phone ? `, ${a.phone}` : ''}<br />
                                                {a.address}, {a.district}, {a.province}
                                                {a.reference && <><br /><span className="text-text-faint">{a.reference}</span></>}
                                            </p>
                                        </div>
                                        <div className="flex gap-4 shrink-0">
                                            {!a.is_default && <button onClick={() => makeDefault(a)} className={linkBtn}>{t('Hacer principal')}</button>}
                                            <button onClick={() => setEditing(a)} className={linkBtn}>{t('Editar')}</button>
                                            <button onClick={() => remove(a)} className="text-sm font-semibold text-white/50 hover:text-danger">{t('Eliminar')}</button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {editing === 'new'
                            ? <AddressForm initial={blank} onCancel={() => setEditing(null)} onSave={save} />
                            : <button onClick={() => setEditing('new')} className={btnGhost}>{t('Agregar dirección')}</button>}
                        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
                    </div>
                )}
            </Section>

            <Section id="entrega" title="Entrega a domicilio" hint="Elige qué hacemos cuando tu paquete llega a Panamá y está listo.">
                <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={t('Cómo recibes tus paquetes')}>
                    {[
                        ['pickup', 'Lo retiro yo', 'Te avisamos y pasas por él a la sucursal, tú o una persona autorizada.'],
                        ['delivery', 'Llévenlo a mi casa', main ? t('Lo llevamos a "{label}": {address}, {district}.', { ...main, label: t(main.label) }) : 'Necesitas una dirección principal arriba.'],
                    ].map(([value, title, text]) => (
                        <button key={value} type="button" role="radio" aria-checked={mode === value}
                            disabled={value === 'delivery' && !main && mode !== 'delivery'} onClick={() => mode !== value && chooseMode(value)}
                            className={`text-left rounded-2xl border p-5 transition-colors disabled:opacity-50 ${mode === value ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/25'}`}>
                            <span className="flex items-center gap-3 font-semibold text-white">
                                <span className={`h-4 w-4 rounded-full border-2 ${mode === value ? 'border-primary bg-primary shadow-[inset_0_0_0_3px_#050C17]' : 'border-white/30'}`} />
                                {t(title)}
                            </span>
                            <span className="mt-2 block text-sm text-text-muted leading-relaxed">{t(text)}</span>
                        </button>
                    ))}
                </div>
                {mode === 'delivery' && <p className="mt-4 text-sm text-text-muted">{t('Te escribimos por WhatsApp para coordinar el día y la hora antes de salir.')}</p>}
                {mode === 'delivery' && !main && <p className="mt-2 text-sm text-danger">{t('Elige una dirección principal para que podamos llevarlo.')}</p>}
            </Section>
        </>
    );
};

export default Addresses;
