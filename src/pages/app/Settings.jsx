import React, { useState, useEffect } from 'react';
import { Save, Building2, Palette, Upload, Eye, CheckCircle, Loader2 } from 'lucide-react';

const DEFAULT_BRANDING = {
    company_name: 'BoxExpress',
    ruc: '900.123.456-7',
    address: '8400 NW 25th St, Doral, FL',
    phone: '+507 6987-1234',
    email: 'soporte@boxexpress.com',
    footer_terms: 'Gracias por su preferencia. El pago debe realizarse dentro de los 5 días hábiles.',
    // Branding (Fase 5)
    logo_url: '',
    primary_color: '#2F7BFF',
    header_text: 'Servicios Logísticos Integrales',
    footer_text: 'www.boxexpress.com | soporte@boxexpress.com | +507 6987-1234',
    document_membrete: 'BoxExpress — Documento Interno No Fiscal',
};

const TABS = [
    { id: 'empresa', label: 'Información de Empresa', icon: Building2 },
    { id: 'branding', label: 'Identidad Visual', icon: Palette },
];

const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm";
const labelClass = "text-sm font-medium text-text-muted block mb-1.5";

const Settings = () => {
    const [activeTab, setActiveTab] = useState('empresa');
    const [form, setForm] = useState(DEFAULT_BRANDING);
    const [isSaving, setIsSaving] = useState(false);
    const [savedOk, setSavedOk] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('company_branding');
        if (saved) setForm(JSON.parse(saved));
    }, []);

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            localStorage.setItem('company_branding', JSON.stringify(form));
            // Expose globally for PDF generators to pick up
            window.__companyBranding = form;
            setIsSaving(false);
            setSavedOk(true);
            setTimeout(() => setSavedOk(false), 3000);
        }, 700);
    };

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Configuración</h1>
                <p className="text-text-muted">Datos de la empresa, branding y preferencias del sistema.</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/10 w-fit">
                {TABS.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                            : 'text-text-muted hover:text-white'}`}
                    >
                        <tab.icon size={16} /> {tab.label}
                    </button>
                ))}
            </div>

            {/* ─── Tab: Empresa ─────────────────────────────────────── */}
            {activeTab === 'empresa' && (
                <div className="glass-card p-8 rounded-2xl text-white">
                    <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Información de la Empresa</h3>
                    <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className={labelClass}>Nombre de la Empresa</label>
                                <input name="company_name" value={form.company_name} onChange={handleChange} className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>RUC / NIT / Tax ID</label>
                                <input name="ruc" value={form.ruc} onChange={handleChange} className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Dirección Bodega (USA)</label>
                                <input name="address" value={form.address} onChange={handleChange} className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>Teléfono Contacto</label>
                                <input name="phone" value={form.phone} onChange={handleChange} className={inputClass} />
                            </div>
                            <div className="md:col-span-2">
                                <label className={labelClass}>Email</label>
                                <input name="email" type="email" value={form.email} onChange={handleChange} className={inputClass} />
                            </div>
                        </div>
                        <div>
                            <label className={labelClass}>Términos y Condiciones (Footer Factura)</label>
                            <textarea name="footer_terms" rows={4} value={form.footer_terms} onChange={handleChange} className={inputClass + " resize-none"} />
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Tab: Branding ────────────────────────────────────── */}
            {activeTab === 'branding' && (
                <div className="space-y-6">
                    <div className="glass-card p-8 rounded-2xl text-white">
                        <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
                            <Palette size={20} className="text-primary" /> Identidad Visual
                        </h3>
                        <p className="text-text-muted text-sm mb-6">Estos datos se aplican a los PDFs generados y documentos logísticos.</p>

                        <div className="space-y-6">
                            {/* Color & Logo row */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelClass}>Color Principal</label>
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <input
                                                type="color"
                                                name="primary_color"
                                                value={form.primary_color}
                                                onChange={handleChange}
                                                className="w-12 h-12 rounded-xl border border-white/10 cursor-pointer bg-transparent p-1"
                                                title="Color principal de la empresa"
                                            />
                                        </div>
                                        <input
                                            name="primary_color"
                                            value={form.primary_color}
                                            onChange={handleChange}
                                            placeholder="#2F7BFF"
                                            className={inputClass}
                                        />
                                    </div>
                                    <p className="text-xs text-text-muted mt-1.5">Se aplica a encabezados de PDFs y documentos logísticos.</p>
                                </div>
                                <div>
                                    <label className={labelClass}>Logo URL</label>
                                    <input
                                        name="logo_url"
                                        value={form.logo_url}
                                        onChange={handleChange}
                                        placeholder="https://mi-empresa.com/logo.png"
                                        className={inputClass}
                                    />
                                    <p className="text-xs text-text-muted mt-1.5">URL pública de la imagen (PNG/JPG recomendado).</p>
                                </div>
                            </div>

                            {/* Text fields */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelClass}>Texto de Encabezado (Documentos)</label>
                                    <input name="header_text" value={form.header_text} onChange={handleChange} placeholder="Ej: Servicios Logísticos Integrales" className={inputClass} />
                                </div>
                                <div>
                                    <label className={labelClass}>Texto de Pie de Página</label>
                                    <input name="footer_text" value={form.footer_text} onChange={handleChange} placeholder="www.empresa.com | contacto@empresa.com" className={inputClass} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}>Membrete de Documento</label>
                                    <input name="document_membrete" value={form.document_membrete} onChange={handleChange} placeholder="Ej: Empresa S.A. — Documento Interno No Fiscal" className={inputClass} />
                                    <p className="text-xs text-text-muted mt-1.5">Aparece en el footer de todos los PDFs generados.</p>
                                </div>
                            </div>

                            {/* Live Preview */}
                            <div className="border border-white/10 rounded-2xl overflow-hidden">
                                <div className="bg-white/5 px-4 py-2.5 border-b border-white/10 flex items-center gap-2">
                                    <Eye size={14} className="text-text-muted" />
                                    <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Vista Previa de Membrete</span>
                                </div>
                                <div className="p-6 bg-white/[0.02]">
                                    <div className="bg-white rounded-xl p-6 shadow-xl">
                                        {/* PDF Header Preview */}
                                        <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-200">
                                            <div>
                                                {form.logo_url ? (
                                                    <img src={form.logo_url} alt="Logo" className="h-10 mb-1 object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-lg mb-1 flex items-center justify-center" style={{ backgroundColor: form.primary_color + '20' }}>
                                                        <Building2 size={20} style={{ color: form.primary_color }} />
                                                    </div>
                                                )}
                                                <p className="text-gray-800 font-bold text-sm">{form.company_name}</p>
                                                <p className="text-gray-500 text-xs">{form.header_text}</p>
                                                <p className="text-gray-400 text-xs">{form.address}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-xl" style={{ color: form.primary_color }}>FACTURA</p>
                                                <p className="text-gray-400 text-xs mt-1">N°: INV-2024-001</p>
                                                <p className="text-gray-400 text-xs">{new Date().toLocaleDateString('es-PA')}</p>
                                            </div>
                                        </div>
                                        {/* Footer Preview */}
                                        <div className="mt-4 pt-3 border-t border-gray-200">
                                            <p className="text-xs text-gray-400 text-center">{form.document_membrete}</p>
                                            <p className="text-xs text-gray-300 text-center mt-1">{form.footer_text}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Save Button */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-primary hover:bg-primary-glow text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-60"
                >
                    {isSaving ? (
                        <><Loader2 size={18} className="animate-spin" /> Guardando...</>
                    ) : savedOk ? (
                        <><CheckCircle size={18} /> ¡Guardado!</>
                    ) : (
                        <><Save size={18} /> Guardar Cambios</>
                    )}
                </button>
            </div>
        </div>
    );
};

export default Settings;

