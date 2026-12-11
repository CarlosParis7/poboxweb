import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import useScrollLock from '../hooks/useScrollLock';

// Avisa a las páginas abiertas del admin que recarguen sus datos.
export const notifyDataChanged = () => window.dispatchEvent(new Event('admin:data-changed'));

export const useDataChanged = (reload) => {
    useEffect(() => {
        window.addEventListener('admin:data-changed', reload);
        return () => window.removeEventListener('admin:data-changed', reload);
    }, [reload]);
};

export const inputClass =
    'w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 ' +
    'focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-colors';

export const Field = ({ label, htmlFor, hint, children }) => (
    <div className="space-y-1.5">
        <label htmlFor={htmlFor} className="text-xs font-semibold uppercase tracking-wider text-text-muted">{label}</label>
        {children}
        {hint && <p className="text-[11px] text-text-muted/70">{hint}</p>}
    </div>
);

const AdminModal = ({ isOpen, onClose, title, subtitle, icon: Icon, children }) => {
    useScrollLock(isOpen);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="admin-modal-title"
                className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-sunken border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl"
            >
                <button onClick={onClose} aria-label="Cerrar" className="absolute top-4 right-4 p-2 rounded-full text-text-muted hover:text-white hover:bg-white/5 transition-colors">
                    <X size={18} />
                </button>
                <div className="flex items-center gap-3 mb-6 pr-8">
                    {Icon && <span className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20"><Icon size={20} /></span>}
                    <div>
                        <h2 id="admin-modal-title" className="text-xl font-bold text-white">{title}</h2>
                        {subtitle && <p className="text-sm text-text-muted">{subtitle}</p>}
                    </div>
                </div>
                {children}
            </div>
        </div>
    );
};

export default AdminModal;
