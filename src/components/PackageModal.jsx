import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Loader2, Package, User, Scale, Box, DollarSign, FileText } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';
import { createPackage, updatePackage } from '../data/supabaseData';
import { useAuth } from '../context/AuthContext';

const PackageModal = ({ isOpen, onClose, initialData = null, onSave }) => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [formState, setFormState] = useState('idle');
    const [formData, setFormData] = useState({
        trackingId: '',
        client: '',
        description: '',
        weight: '',
        dimensions: '',
        value: '',
        status: 'En Almacén'
    });
    const modalRef = useRef(null);

    // Custom hook to lock body scroll
    useScrollLock(isOpen);

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setFormData(initialData);
            } else {
                setFormData({
                    trackingId: '',
                    client: '',
                    description: '',
                    weight: '',
                    dimensions: '',
                    value: '',
                    status: 'En Almacén'
                });
            }
            setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 100);
        } else {
            setFormState('idle');
        }
    }, [isOpen, initialData]);

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEscape);
        }
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormState('loading');

        try {
            if (initialData?._uuid) {
                // Update existing package
                await updatePackage(initialData._uuid, {
                    status: formData.status,
                    weight: formData.weight.includes('lb') ? formData.weight : `${formData.weight} lb`,
                    description: formData.description,
                });
            } else {
                // Create new package
                await createPackage(companyId, {
                    trackingId: formData.trackingId,
                    description: formData.description,
                    weight: formData.weight,
                    status: formData.status,
                });
            }

            setFormState('success');
            if (onSave) onSave(formData);
        } catch (err) {
            console.error('[PackageModal] Error:', err);
            setFormState('idle');
            alert('Error al guardar el paquete. Intenta de nuevo.');
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
        >
            {/* Blocking Overlay */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="package-modal-title"
                className="relative z-[1001] w-full max-w-lg glass-card rounded-3xl p-8 overflow-hidden animate-in zoom-in-95 duration-200 shadow-xl"
            >
                {/* Glow Effects */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 z-10"
                >
                    <X size={20} />
                </button>

                {/* Content */}
                {formState === 'success' ? (
                    <div className="flex flex-col items-center text-center py-8 relative z-10">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-4 animate-in zoom-in">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">¡Paquete Registrado!</h3>
                        <p className="text-text-muted">
                            El paquete ha sido ingresado al sistema correctamente.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => { setFormState('idle'); setFormData({ trackingId: '', client: '', description: '', weight: '', dimensions: '', value: '', status: 'En Almacén' }); }}
                                className="px-6 py-2 bg-primary hover:bg-primary-glow rounded-full text-white font-medium transition-colors"
                            >
                                Registrar Otro
                            </button>
                            <button
                                onClick={onClose}
                                className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-white font-medium transition-colors"
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="relative z-10">
                        <h2 id="package-modal-title" className="text-2xl font-bold text-white mb-2 relative flex items-center gap-2">
                            <Package className="text-primary" /> {initialData ? 'Editar Paquete' : 'Registrar Paquete'}
                        </h2>
                        <p className="text-text-muted mb-6">
                            {initialData ? 'Modifica los detalles del paquete existente.' : 'Ingresa los detalles del nuevo paquete recibido.'}
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Tracking ID</label>
                                    <div className="relative">
                                        <Package size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            required
                                            value={formData.trackingId}
                                            onChange={(e) => setFormData({ ...formData, trackingId: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono uppercase"
                                            placeholder="BOX-XXXXX"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Casillero</label>
                                    <div className="relative">
                                        <User size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            required
                                            value={formData.client}
                                            onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono uppercase"
                                            placeholder="PTY-XXXXX"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-text-muted ml-1">Descripción</label>
                                <div className="relative">
                                    <FileText size={16} className="absolute left-3 top-3.5 text-white/30" />
                                    <input
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="Ej. Zapatos Nike, Laptop Dell..."
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Peso (Lb)</label>
                                    <div className="relative">
                                        <Scale size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            type="number"
                                            step="1"
                                            min="0"
                                            required
                                            value={formData.weight}
                                            onChange={(e) => {
                                                const w = e.target.value.replace(/[^0-9]/g, '');
                                                const val = w ? (parseInt(w) * 2.50).toFixed(2) : '';
                                                setFormData({ ...formData, weight: w, value: val });
                                            }}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Dimensiones</label>
                                    <div className="relative">
                                        <Box size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            value={formData.dimensions}
                                            onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="LxWxH"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-text-muted ml-1">Valor ($)</label>
                                    <div className="relative">
                                        <DollarSign size={16} className="absolute left-3 top-3.5 text-white/30" />
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={formData.value}
                                            onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>
                            </div>



                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={formState === 'loading'}
                                    className="w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] transition-all flex items-center justify-center gap-2"
                                >
                                    {formState === 'loading' ? (
                                        <Loader2 className="animate-spin w-5 h-5" />
                                    ) : (
                                        initialData ? 'Guardar Cambios' : 'Guardar Paquete'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PackageModal;
