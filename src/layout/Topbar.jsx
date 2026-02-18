import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Plus, Package, User, FileText, X, Menu } from 'lucide-react';

const Topbar = ({ onOpenPackage, onOpenClient, onToggleSidebar }) => {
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
        { id: 1, title: 'Nuevo paquete recibido', desc: 'Tracking BOX-10298 llegó a Miami', time: 'Hace 5 min', unread: true },
        { id: 2, title: 'Factura vencida', desc: 'La factura INV-003 de Importadora Global', time: 'Hace 1 hora', unread: true },
        { id: 3, title: 'Cliente registrado', desc: 'Juan Perez completó su registro', time: 'Hace 2 horas', unread: false },
    ];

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
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    </button>

                    {/* Notifications Dropdown */}
                    {isNotificationsOpen && (
                        <div className="absolute right-0 top-12 w-80 bg-[#0B1220] border border-white/10 rounded-2xl shadow-xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/5">
                                <h3 className="text-white font-bold text-sm">Notificaciones</h3>
                                <button className="text-xs text-primary hover:text-white transition-colors">Marcar leídas</button>
                            </div>
                            <div className="max-h-[300px] overflow-y-auto">
                                {notifications.map((notif) => (
                                    <div key={notif.id} className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer ${notif.unread ? 'bg-white/[0.02]' : ''}`}>
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className={`text-sm font-medium ${notif.unread ? 'text-white' : 'text-text-muted'}`}>{notif.title}</h4>
                                            <span className="text-[10px] text-text-muted">{notif.time}</span>
                                        </div>
                                        <p className="text-xs text-text-muted/80">{notif.desc}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 text-center border-t border-white/5 bg-white/5">
                                <button className="text-xs text-text-muted hover:text-white transition-colors">Ver todas</button>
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
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Topbar;
