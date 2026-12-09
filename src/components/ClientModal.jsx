import React, { useState, useEffect } from 'react';
import { UserPlus, Loader2, CheckCircle } from 'lucide-react';
import AdminModal, { Field, inputClass, notifyDataChanged } from './AdminModal';
import { createCustomer } from '../data/supabaseData';
import { useAuth } from '../context/AuthContext';

const empty = { name: '', email: '', phone: '', type: 'Personal' };

// Crea la ficha del cliente; el casillero BOXU#### lo asigna la base de datos.
// Si luego se registra en el sitio con este correo, queda vinculado a esta ficha.
const ClientModal = ({ isOpen, onClose }) => {
    const { profile } = useAuth();
    const [form, setForm] = useState(empty);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [created, setCreated] = useState(null);

    useEffect(() => {
        if (isOpen) { setForm(empty); setError(null); setCreated(null); }
    }, [isOpen]);

    const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            const row = await createCustomer(profile?.company_id, {
                name: form.name.trim(),
                email: form.email.trim().toLowerCase() || null,
                phone: form.phone.trim() || null,
                type: form.type,
            });
            setCreated(row);
            notifyDataChanged();
        } catch (err) {
            setError(err.code === '23505' ? 'Ya existe un cliente con ese correo.' : 'No se pudo crear el cliente.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <AdminModal isOpen={isOpen} onClose={onClose} icon={UserPlus} title="Nuevo cliente" subtitle="Se le asigna su casillero automáticamente.">
            {created ? (
                <div className="text-center py-6">
                    <CheckCircle size={40} className="mx-auto text-emerald-400 mb-3" />
                    <p className="text-white font-bold text-lg">{created.name}</p>
                    <p className="text-text-muted text-sm mt-1">Casillero asignado</p>
                    <p className="font-mono text-2xl text-primary font-bold mt-2">{created.locker_id}</p>
                    <div className="flex gap-3 mt-8">
                        <button onClick={() => { setForm(empty); setCreated(null); }} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium">Crear otro</button>
                        <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold">Listo</button>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && <p role="alert" className="text-sm text-danger bg-danger/10 border border-danger/20 rounded-xl px-4 py-2.5">{error}</p>}
                    <Field label="Nombre completo o empresa" htmlFor="cl-name">
                        <input id="cl-name" required autoFocus value={form.name} onChange={set('name')} className={inputClass} placeholder="Juan Pérez" />
                    </Field>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Correo" htmlFor="cl-email" hint="Con este correo podrá entrar al portal.">
                            <input id="cl-email" type="email" value={form.email} onChange={set('email')} className={inputClass} placeholder="cliente@correo.com" />
                        </Field>
                        <Field label="Teléfono" htmlFor="cl-phone">
                            <input id="cl-phone" type="tel" value={form.phone} onChange={set('phone')} className={inputClass} placeholder="+507 6000-0000" />
                        </Field>
                    </div>
                    <Field label="Tipo" htmlFor="cl-type">
                        <select id="cl-type" value={form.type} onChange={set('type')} className={inputClass}>
                            <option>Personal</option>
                            <option>Empresa</option>
                        </select>
                    </Field>
                    <button type="submit" disabled={saving} className="w-full py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold flex items-center justify-center gap-2 disabled:opacity-60">
                        {saving ? <Loader2 className="animate-spin" size={18} /> : 'Crear cliente'}
                    </button>
                </form>
            )}
        </AdminModal>
    );
};

export default ClientModal;
