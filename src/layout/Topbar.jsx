import React, { useState, useRef, useEffect } from 'react';
import { Plus, Package, User, Menu, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Topbar = ({ onOpenPackage, onOpenClient, onToggleSidebar }) => {
    const { profile, user } = useAuth();
    const [isNewMenuOpen, setIsNewMenuOpen] = useState(false);
    const newMenuRef = useRef(null);

    useEffect(() => {
        const close = (e) => { if (!newMenuRef.current?.contains(e.target)) setIsNewMenuOpen(false); };
        document.addEventListener('mousedown', close);
        return () => document.removeEventListener('mousedown', close);
    }, []);

    const actions = [
        { label: 'Paquete', hint: 'Registrar ingreso en bodega', icon: Package, onClick: onOpenPackage },
        { label: 'Cliente', hint: 'Crear ficha de cliente', icon: User, onClick: onOpenClient },
    ];

    return (
        <header className="h-20 shrink-0 border-b border-white/10 bg-surface-sunken/80 backdrop-blur-md flex items-center gap-4 px-4 md:px-8 relative z-30">
            <button onClick={onToggleSidebar} aria-label="Abrir menú" className="lg:hidden text-text-muted hover:text-white p-1">
                <Menu size={22} />
            </button>

            <div className="ml-auto flex items-center gap-3">
                <Link to="/" target="_blank" className="hidden sm:flex items-center gap-1.5 text-sm text-text-muted hover:text-white transition-colors px-3 py-2">
                    Ver sitio <ExternalLink size={14} />
                </Link>

                <div className="relative" ref={newMenuRef}>
                    <button
                        onClick={() => setIsNewMenuOpen(v => !v)}
                        aria-haspopup="menu"
                        aria-expanded={isNewMenuOpen}
                        className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-snow px-4 py-2.5 rounded-xl text-sm font-semibold shadow-[0_2px_12px_rgba(23,126,249,0.25)] transition-colors"
                    >
                        <Plus size={16} /> Nuevo
                    </button>
                    {isNewMenuOpen && (
                        <div role="menu" className="absolute right-0 mt-2 w-64 bg-surface-well border border-white/10 rounded-2xl shadow-2xl p-2">
                            {actions.map(({ label, hint, icon: Icon, onClick }) => (
                                <button
                                    key={label}
                                    role="menuitem"
                                    onClick={() => { onClick(); setIsNewMenuOpen(false); }}
                                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-left transition-colors"
                                >
                                    <span className="p-2 rounded-lg bg-primary/10 text-primary"><Icon size={16} /></span>
                                    <span>
                                        <span className="block text-sm font-semibold text-white">{label}</span>
                                        <span className="block text-[11px] text-text-muted">{hint}</span>
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="hidden md:flex items-center gap-3 pl-3 border-l border-white/10">
                    <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center text-primary text-sm font-bold">
                        {(profile?.name || user?.email || 'A').slice(0, 1).toUpperCase()}
                    </div>
                    <div className="leading-tight">
                        <p className="text-sm font-semibold text-white max-w-[160px] truncate">{profile?.name || 'Administrador'}</p>
                        <p className="text-[11px] text-text-muted max-w-[160px] truncate">{user?.email}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
