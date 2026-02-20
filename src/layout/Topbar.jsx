import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Plus, Package, User, FileText, X, Menu, Check } from 'lucide-react';

const Topbar = ({ onOpenPackage, onOpenClient, onToggleSidebar, onOpenQuote }) => {
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isNewMenuOpen, setIsNewMenuOpen] = useState(false);
    const notifRef = useRef(null);
    const newMenuRef = useRef(null);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setIsNotificationsOpen(false);
            }
            if (newMenuRef.current && !newMenuRef.current.contains(event.target)) {
                setIsNewMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const notifications = [
        { id: 1, type: 'package', title: 'Nuevo paquete recibido', desc: 'Tracking BOX-10298 llegó a Miami', time: 'Hace 5 min', unread: true },
        { id: 2, type: 'invoice', title: 'Factura vencida', desc: 'La factura INV-003 de Importadora Global', time: 'Hace 1 hora', unread: true },
        { id: 3, type: 'user', title: 'Cliente registrado', desc: 'Juan Perez completó su registro', time: 'Hace 2 horas', unread: false },
    ];

    const getIcon = (type) => {
        switch (type) {
            case 'package': return <Package size={16} />;
            case 'invoice': return <FileText size={16} />;
            case 'user': return <User size={16} />;
            default: return <Bell size={16} />;
        }
    };

    const getIconStyles = (type) => {
        switch (type) {
            case 'package': return 'bg-blue-500/10 text-blue-500';
            case 'invoice': return 'bg-red-500/10 text-red-500';
            case 'user': return 'bg-emerald-500/10 text-emerald-500';
            default: return 'bg-slate-500/10 text-slate-500';
        }
    };

    return (
        <header className="h-20 bg-[#0B1220]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 gap-4">
            {/* Mobile Toggle */}
            <button
                onClick={onToggleSidebar}
                className="lg:hidden text-text-muted hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
                <Menu size={24} />
            </button>
            {/* Search */}
            <div className="flex-1 max-w-md">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar paquetes, clientes o facturas..."
                        className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all focus:bg-white/10"
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
                {/* Notifications */}
                <div className="relative" ref={notifRef}>
                    <button
                        onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                        className={`relative w-10 h-10 rounded-full flex items-center justify-center text-white transition-all ${isNotificationsOpen ? 'bg-white/10' : 'bg-white/5 hover:bg-white/10'}`}
                    >
                        <Bell size={20} />
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
                    </button>

                    {/* Notifications Dropdown */}
                    {isNotificationsOpen && (
                        <div className="absolute right-0 top-12 w-96 bg-[#0B1220] border border-white/10 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/[0.02]">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-white font-bold text-sm">Notificaciones</h3>
                                    <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">2 Nuevas</span>
                                </div>
                                <button className="flex items-center gap-1 text-xs text-text-muted hover:text-white transition-colors">
                                    <Check size={14} /> Marcar leídas
                                </button>
                            </div>
                            <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                                {notifications.map((notif) => (
                                    <div
                                        key={notif.id}
                                        className={`p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer group flex gap-4 ${notif.unread ? 'bg-primary/[0.03]' : ''}`}
                                    >
                                        <div className={`mt-1 p-2 rounded-xl shrink-0 h-fit ${getIconStyles(notif.type)}`}>
                                            {getIcon(notif.type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-1 gap-2">
                                                <h4 className={`text-sm font-semibold truncate ${notif.unread ? 'text-white' : 'text-text-muted group-hover:text-slate-300'}`}>
                                                    {notif.title}
                                                </h4>
                                                <span className="text-[10px] text-text-muted/60 whitespace-nowrap shrink-0">{notif.time}</span>
                                            </div>
                                            <p className="text-xs text-text-muted/80 group-hover:text-text-muted leading-relaxed line-clamp-2">
                                                {notif.desc}
                                            </p>
                                        </div>
                                        {notif.unread && (
                                            <div className="self-center shrink-0">
                                                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(47,123,255,0.6)]"></div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 text-center border-t border-white/5 bg-white/[0.02]">
                                <button className="text-xs font-medium text-text-muted hover:text-white transition-colors w-full py-1">
                                    Ver todas las notificaciones
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="h-8 w-[1px] bg-white/10 mx-2" />

                {/* New Action Menu */}
                <div className="relative" ref={newMenuRef}>
                    <button
                        onClick={() => setIsNewMenuOpen(!isNewMenuOpen)}
                        className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-4 py-2 rounded-full text-sm font-bold shadow-[0_0_15px_rgba(47,123,255,0.3)] transition-all hover:scale-105 active:scale-95"
                    >
                        <Plus size={18} />
                        <span>Nuevo</span>
                    </button>

                    {/* Dropdown Menu */}
                    {isNewMenuOpen && (
                        <div className="absolute right-0 top-12 w-48 bg-[#0B1220] border border-white/10 rounded-2xl shadow-xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50 p-1">
                            <button
                                onClick={() => { onOpenPackage(); setIsNewMenuOpen(false); }}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-sm transition-colors text-left group"
                            >
                                <div className="p-1.5 rounded-lg bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Package size={16} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-medium">Paquete</span>
                                    <span className="text-[10px] text-text-muted">Registrar ingreso</span>
                                </div>
                            </button>
                            <button
                                onClick={() => { onOpenClient(); setIsNewMenuOpen(false); }}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-sm transition-colors text-left group"
                            >
                                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                    <User size={16} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-medium">Cliente</span>
                                    <span className="text-[10px] text-text-muted">Crear cuenta</span>
                                </div>
                            </button>
                            <button
                                onClick={() => { onOpenQuote(); setIsNewMenuOpen(false); }}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-sm transition-colors text-left group"
                            >
                                <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                    <FileText size={16} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-medium">Cotización</span>
                                    <span className="text-[10px] text-text-muted">Calcular envío</span>
                                </div>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Topbar;
