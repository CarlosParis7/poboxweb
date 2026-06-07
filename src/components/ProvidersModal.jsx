import React, { useState, useEffect } from 'react';
import { X, Building2, Save, Loader2 } from 'lucide-react';

const PROVIDER_TYPES = [
    { value: 'naviera', label: 'Naviera' },
    { value: 'transportista', label: 'Transportista' },
    { value: 'aerolinea', label: 'Aerolínea' },
    { value: 'puerto', label: 'Puerto' },
    { value: 'agente_carga', label: 'Agente de Carga' },
    { value: 'corredor_aduana', label: 'Corredor de Aduana' },
    { value: 'otro', label: 'Otro' },
];

const EMPTY_FORM = {
    name: '',
    type: 'naviera',
    contact_name: '',
    phone: '',
    email: '',
    status: 'activo',
};

const ProvidersModal = ({ isOpen, onClose, onSave, editData = null }) => {
    const [form, setForm] = useState(EMPTY_FORM);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (editData) {
            setForm({
                name: editData.name || '',
                type: editData.type || 'naviera',
                contact_name: editData.contact_name || '',
                phone: editData.phone || '',
                email: editData.email || '',
                status: editData.status || 'activo',
            });
        } else {
            setForm(EMPTY_FORM);
        }
    }, [editData, isOpen]);

    useEffect(() => {
        const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
        if (isOpen) window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        setIsSaving(true);
        setTimeout(() => {
            const record = {
                ...form,
                id: editData?.id || `PRV-${String(Date.now()).slice(-4)}`,
                company_id: 'company-001',
                created_at: editData?.created_at || new Date().toISOString().split('T')[0],
            };
            onSave(record, !!editData);
            setIsSaving(false);
            onClose();
        }, 600);
    };

    const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all";
    const labelClass = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5";

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative z-[1001] w-full max-w-lg bg-[#0B1220] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                        <Building2 size={20} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white">{editData ? 'Editar Proveedor' : 'Nuevo Proveedor'}</h2>
                        <p className="text-xs text-text-muted">Completa los datos del proveedor</p>
                    </div>
                    <button onClick={onClose} className="ml-auto p-2 text-text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className={labelClass}>Nombre de la Empresa</label>
                            <input name="name" value={form.name} onChange={handleChange} required placeholder="Ej: Maersk Line Panamá" className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Tipo</label>
                            <select name="type" value={form.type} onChange={handleChange} className={inputClass + " cursor-pointer"}>
                                {PROVIDER_TYPES.map(t => <option key={t.value} value={t.value} className="bg-[#0B1220]">{t.label}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>Estado</label>
                            <select name="status" value={form.status} onChange={handleChange} className={inputClass + " cursor-pointer"}>
                                <option value="activo" className="bg-[#0B1220]">Activo</option>
                                <option value="inactivo" className="bg-[#0B1220]">Inactivo</option>
                            </select>
                        </div>
                        <div className="col-span-2">
                            <label className={labelClass}>Nombre del Contacto</label>
                            <input name="contact_name" value={form.contact_name} onChange={handleChange} placeholder="Ej: Juan Pérez" className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Teléfono</label>
                            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+507 6000-0000" className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Email</label>
                            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="contacto@empresa.com" className={inputClass} />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 text-sm text-text-muted hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-colors">
                            Cancelar
                        </button>
                        <button type="submit" disabled={isSaving} className="flex-1 py-2.5 text-sm font-bold bg-primary hover:bg-primary-glow text-white rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                            {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            {editData ? 'Guardar Cambios' : 'Crear Proveedor'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProvidersModal;
