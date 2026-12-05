import React, { useState, useEffect } from 'react';
import { Package, Loader2 } from 'lucide-react';
import AdminModal, { Field, inputClass, notifyDataChanged } from './AdminModal';
import { createPackage, updatePackage, fetchCustomers } from '../data/supabaseData';
import { useAuth } from '../context/AuthContext';
import { PACKAGE_STATUSES } from '../config/business';

const empty = { trackingId: '', customerId: '', description: '', weight: '', status: PACKAGE_STATUSES[0] };

// initialData (editar): un paquete de fetchPackages ({ _uuid, id, customer_id, description, weight, status })
const PackageModal = ({ isOpen, onClose, initialData = null, onSave }) => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [form, setForm] = useState(empty);
    const [customers, setCustomers] = useState([]);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [savedCount, setSavedCount] = useState(0);
    const isEdit = Boolean(initialData?._uuid);

    useEffect(() => {
        if (!isOpen) return;
        setError(null);
        setSavedCount(0);
        setForm(isEdit ? {
            trackingId: initialData.id,
            customerId: initialData.customer_id || '',
            description: initialData.description || '',
            weight: parseFloat(initialData.weight) || '',
            status: initialData.status,
        } : empty);
        if (companyId) fetchCustomers(companyId).then(setCustomers);
    }, [isOpen, initialData, isEdit, companyId]);

    const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            if (isEdit) {
                await updatePackage(initialData._uuid, {
                    customer_id: form.customerId || null,
                    description: form.description,
                    weight: `${form.weight} lb`,
                    status: form.status,
                });
            } else {
                await createPackage(companyId, form);
            }
            notifyDataChanged();
            onSave?.(form);
            if (isEdit) return onClose();
            // Registro en serie: deja el formulario listo para el siguiente paquete.
            setSavedCount(n => n + 1);
            setForm(f => ({ ...empty, customerId: f.customerId }));
        } catch (err) {
            setError(err.code === '23505'
                ? 'Ese número de tracking ya está registrado.'
                : 'No se pudo guardar el paquete. Intenta de nuevo.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <AdminModal
            isOpen={isOpen}
            onClose={onClose}
            icon={Package}
            title={isEdit ? `Paquete ${initialData.id}` : 'Registrar paquete'}
            subtitle={isEdit ? 'Actualiza el estado o los datos del paquete.' : 'Ingreso en bodega de Miami.'}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {savedCount > 0 && (
                    <p role="status" className="text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
                        {savedCount === 1 ? 'Paquete guardado.' : `${savedCount} paquetes guardados.`} Puedes registrar el siguiente.
                    </p>
                )}
                {error && <p role="alert" className="text-sm text-danger bg-danger/10 border border-danger/20 rounded-xl px-4 py-2.5">{error}</p>}

                <Field label="Número de tracking" htmlFor="pkg-tracking">
                    <input id="pkg-tracking" required disabled={isEdit} autoFocus={!isEdit} value={form.trackingId} onChange={set('trackingId')}
                        className={`${inputClass} font-mono uppercase disabled:opacity-60`} placeholder="1Z999AA10123456784" />
                </Field>

                <Field label="Cliente / casillero" htmlFor="pkg-customer" hint={customers.length === 0 ? 'Aún no hay clientes. Se crean solos cuando se registran en el sitio.' : null}>
                    <select id="pkg-customer" required value={form.customerId} onChange={set('customerId')} className={inputClass}>
                        <option value="" disabled>Selecciona un cliente…</option>
                        {customers.map(c => (
                            <option key={c.id} value={c.id}>{c.locker_id ? `${c.locker_id} · ` : ''}{c.name}</option>
                        ))}
                    </select>
                </Field>

                <Field label="Contenido" htmlFor="pkg-description">
                    <input id="pkg-description" required value={form.description} onChange={set('description')} className={inputClass} placeholder="Ej. Zapatos Nike, laptop…" />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                    <Field label="Peso (lb)" htmlFor="pkg-weight">
                        <input id="pkg-weight" type="number" step="0.1" min="0.1" required value={form.weight} onChange={set('weight')} className={inputClass} placeholder="0.0" />
                    </Field>
                    <Field label="Estado" htmlFor="pkg-status">
                        <select id="pkg-status" value={form.status} onChange={set('status')} className={inputClass}>
                            {PACKAGE_STATUSES.map(s => <option key={s}>{s}</option>)}
                        </select>
                    </Field>
                </div>

                <button type="submit" disabled={saving}
                    className="w-full py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                    {saving ? <Loader2 className="animate-spin" size={18} /> : isEdit ? 'Guardar cambios' : 'Guardar paquete'}
                </button>
            </form>
        </AdminModal>
    );
};

export default PackageModal;
