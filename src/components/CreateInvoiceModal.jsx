import React, { useState, useEffect } from 'react';
import { FileText, Loader2, Plus, Trash2 } from 'lucide-react';
import AdminModal, { Field, inputClass, notifyDataChanged } from './AdminModal';
import { createInvoice, fetchCustomers } from '../data/supabaseData';
import { useAuth } from '../context/AuthContext';

const today = () => new Date().toISOString().slice(0, 10);
const newLine = () => ({ description: '', amount: '' });

const CreateInvoiceModal = ({ isOpen, onClose }) => {
    const { profile } = useAuth();
    const [customers, setCustomers] = useState([]);
    const [customerId, setCustomerId] = useState('');
    const [date, setDate] = useState(today());
    const [dueDate, setDueDate] = useState('');
    const [lines, setLines] = useState([newLine()]);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!isOpen) return;
        setCustomerId(''); setDate(today()); setDueDate(''); setLines([newLine()]); setError(null);
        if (profile?.company_id) fetchCustomers(profile.company_id).then(setCustomers);
    }, [isOpen, profile?.company_id]);

    const setLine = (i, key) => (e) => setLines(ls => ls.map((l, idx) => idx === i ? { ...l, [key]: e.target.value } : l));
    const total = lines.reduce((s, l) => s + (parseFloat(l.amount) || 0), 0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            await createInvoice({
                customerId, date, dueDate,
                items: lines.map(l => ({ description: l.description.trim(), amount: Number(l.amount) })),
            });
            notifyDataChanged();
            onClose();
        } catch {
            setError('No se pudo crear la factura. Revisa los datos e intenta de nuevo.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <AdminModal isOpen={isOpen} onClose={onClose} icon={FileText} title="Nueva factura" subtitle="El cliente la verá en su portal y podrá descargarla.">
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && <p role="alert" className="text-sm text-danger bg-danger/10 border border-danger/20 rounded-xl px-4 py-2.5">{error}</p>}

                <Field label="Cliente" htmlFor="inv-customer">
                    <select id="inv-customer" required value={customerId} onChange={e => setCustomerId(e.target.value)} className={inputClass}>
                        <option value="" disabled>Selecciona un cliente…</option>
                        {customers.map(c => <option key={c.id} value={c.id}>{c.locker_id} · {c.name}</option>)}
                    </select>
                </Field>

                <div className="grid grid-cols-2 gap-4">
                    <Field label="Fecha" htmlFor="inv-date">
                        <input id="inv-date" type="date" required value={date} onChange={e => setDate(e.target.value)} className={inputClass} />
                    </Field>
                    <Field label="Vence (opcional)" htmlFor="inv-due">
                        <input id="inv-due" type="date" min={date} value={dueDate} onChange={e => setDueDate(e.target.value)} className={inputClass} />
                    </Field>
                </div>

                <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5">Cargos</legend>
                    {lines.map((l, i) => (
                        <div key={i} className="flex gap-2">
                            <input required aria-label={`Descripción del cargo ${i + 1}`} value={l.description} onChange={setLine(i, 'description')}
                                className={`${inputClass} flex-1`} placeholder={i === 0 ? 'Flete 3.5 lb · tracking 1Z…' : 'Descripción'} />
                            <input required type="number" step="0.01" min="0.01" aria-label={`Monto del cargo ${i + 1}`} value={l.amount} onChange={setLine(i, 'amount')}
                                className={`${inputClass} w-28`} placeholder="0.00" />
                            {lines.length > 1 && (
                                <button type="button" onClick={() => setLines(ls => ls.filter((_, idx) => idx !== i))} aria-label={`Quitar cargo ${i + 1}`}
                                    className="p-3 rounded-xl text-text-muted hover:text-danger hover:bg-danger/10"><Trash2 size={16} /></button>
                            )}
                        </div>
                    ))}
                    <button type="button" onClick={() => setLines(ls => [...ls, newLine()])} className="text-sm text-primary hover:text-white flex items-center gap-1.5 pt-1">
                        <Plus size={15} /> Agregar cargo
                    </button>
                </fieldset>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-text-muted">Total</span>
                    <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
                </div>

                <button type="submit" disabled={saving} className="w-full py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold flex items-center justify-center gap-2 disabled:opacity-60">
                    {saving ? <Loader2 className="animate-spin" size={18} /> : 'Crear factura'}
                </button>
            </form>
        </AdminModal>
    );
};

export default CreateInvoiceModal;
