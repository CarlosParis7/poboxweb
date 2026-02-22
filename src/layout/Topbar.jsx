import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Plus, Package, User, FileText, Building2, X, Menu, Check, AlertTriangle, CheckCheck, Clock, Trash2 } from 'lucide-react';

const ALL_NOTIFICATIONS = [
    { id: 1, type: 'package', title: 'Nuevo paquete recibido', desc: 'Tracking BOX-10298 llegó a Miami y está en proceso de despacho.', time: 'Hace 5 min', unread: true },
    { id: 2, type: 'invoice', title: 'Factura vencida', desc: 'La factura INV-003 de Importadora Global está pendiente de pago.', time: 'Hace 1 hora', unread: true },
    { id: 3, type: 'user', title: 'Cliente registrado', desc: 'Juan Pérez completó su registro en el portal de clientes.', time: 'Hace 2 horas', unread: false },
    { id: 4, type: 'package', title: 'Paquete listo para retiro', desc: 'El paquete BOX-10201 de María López ya está listo en bodega.', time: 'Hace 3 horas', unread: false },
    { id: 5, type: 'invoice', title: 'Pago confirmado', desc: 'La factura INV-007 fue marcada como pagada correctamente.', time: 'Ayer', unread: false },
    { id: 6, type: 'system', title: 'Mantenimiento programado', desc: 'El sistema estará en mantenimiento el sábado 22 de 2am a 4am.', time: 'Hace 2 días', unread: false },
];

const Topbar = ({ onOpenPackage, onOpenClient, onToggleSidebar, onOpenQuote, onOpenProvider }) => {
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isNewMenuOpen, setIsNewMenuOpen] = useState(false);
    const [isAllNotificationsOpen, setIsAllNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState(ALL_NOTIFICATIONS);
    const [activeFilter, setActiveFilter] = useState('Todos');
    const notifRef = useRef(null);
    const newMenuRef = useRef(null);

    const unreadCount = notifications.filter(n => n.unread).length;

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

    const getIcon = (type) => {
        switch (type) {
            case 'package': return <Package size={16} />;
            case 'invoice': return <FileText size={16} />;
            case 'user': return <User size={16} />;
            case 'system': return <AlertTriangle size={16} />;
            default: return <Bell size={16} />;
        }
    };

    const getIconStyles = (type) => {
        switch (type) {
            case 'package': return 'bg-blue-500/10 text-blue-500';
            case 'invoice': return 'bg-red-500/10 text-red-500';
            case 'user': return 'bg-emerald-500/10 text-emerald-500';
            case 'system': return 'bg-yellow-500/10 text-yellow-500';
            default: return 'bg-slate-500/10 text-slate-500';
        }
    };

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    };

    const markOneRead = (id) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
    };

    const deleteNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const filteredNotifications = activeFilter === 'Todos'
        ? notifications
        : activeFilter === 'No leídas'
            ? notifications.filter(n => n.unread)
            : notifications.filter(n => n.type === activeFilter.toLowerCase());

    const NotificationItem = ({ notif, showDelete = false }) => (
        <div
            onClick={() => markOneRead(notif.id)}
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
            <div className="flex flex-col items-center gap-2 justify-center">
                {notif.unread && (
                    <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(47,123,255,0.6)]" />
                )}
                {showDelete && (
                    <button
                        onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id); }}
                        className="opacity-0 group-hover:opacity-100 p-1 text-gray-600 hover:text-red-400 transition-all"
                    >
                        <Trash2 size={14} />
                    </button>
                )}
            </div>
        </div>
    );

    return (
        <>
            <header className="h-20 bg-[#0B1220]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 gap-4">
                {/* Mobile Toggle */}
                <button onClick={onToggleSidebar} className="lg:hidden text-text-muted hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors">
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
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {/* Notifications Dropdown */}
                        {isNotificationsOpen && (
                            <div className="absolute right-0 top-12 w-96 bg-[#0B1220] border border-white/10 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                                <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/[0.02]">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-white font-bold text-sm">Notificaciones</h3>
                                        {unreadCount > 0 && (
                                            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">{unreadCount} Nuevas</span>
                                        )}
                                    </div>
                                    <button
                                        onClick={markAllRead}
                                        className="flex items-center gap-1 text-xs text-text-muted hover:text-white transition-colors"
                                    >
                                        <CheckCheck size={14} /> Marcar leídas
                                    </button>
                                </div>
                                <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                                    {notifications.slice(0, 5).map((notif) => (
                                        <NotificationItem key={notif.id} notif={notif} />
                                    ))}
                                </div>
                                <div className="p-3 text-center border-t border-white/5 bg-white/[0.02]">
                                    <button
                                        onClick={() => { setIsNotificationsOpen(false); setIsAllNotificationsOpen(true); }}
                                        className="text-xs font-medium text-primary hover:text-white transition-colors w-full py-1 hover:bg-white/5 rounded-lg"
                                    >
                                        Ver todas las notificaciones →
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
                                <button
                                    onClick={() => { onOpenProvider(); setIsNewMenuOpen(false); }}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-sm transition-colors text-left group"
                                >
                                    <div className="p-1.5 rounded-lg bg-orange-500/20 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                        <Building2 size={16} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-medium">Proveedor</span>
                                        <span className="text-[10px] text-text-muted">Agregar empresa</span>
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Full Notifications Panel */}
            {isAllNotificationsOpen && (
                <div className="fixed inset-0 z-[100] flex">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsAllNotificationsOpen(false)}
                    />

                    {/* Slide-in Panel from Right */}
                    <div className="relative ml-auto w-full max-w-md h-full bg-[#080e1a] border-l border-white/10 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                        {/* Panel Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0">
                            <div>
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <Bell size={20} className="text-primary" />
                                    Notificaciones
                                </h2>
                                <p className="text-xs text-text-muted mt-1">{unreadCount} sin leer de {notifications.length} total</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={markAllRead}
                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text-muted hover:text-white border border-white/10 hover:border-white/20 rounded-lg transition-all"
                                >
                                    <Check size={13} /> Marcar todas
                                </button>
                                <button
                                    onClick={() => setIsAllNotificationsOpen(false)}
                                    className="p-2 text-text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Filter Tabs */}
                        <div className="px-4 py-3 border-b border-white/5 flex gap-2 overflow-x-auto shrink-0">
                            {['Todos', 'No leídas', 'package', 'invoice', 'user'].map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${activeFilter === filter
                                        ? 'bg-primary text-white'
                                        : 'bg-white/5 text-text-muted hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {filter === 'package' ? '📦 Paquetes'
                                        : filter === 'invoice' ? '📄 Facturas'
                                            : filter === 'user' ? '👤 Clientes'
                                                : filter}
                                </button>
                            ))}
                        </div>

                        {/* Notifications List */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar">
                            {filteredNotifications.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full gap-3 text-text-muted py-20">
                                    <Bell size={40} className="opacity-20" />
                                    <p className="text-sm">No hay notificaciones en esta categoría</p>
                                </div>
                            ) : (
                                filteredNotifications.map((notif) => (
                                    <NotificationItem key={notif.id} notif={notif} showDelete />
                                ))
                            )}
                        </div>

                        {/* Panel Footer */}
                        <div className="p-4 border-t border-white/5 shrink-0 bg-white/[0.01]">
                            <button
                                onClick={() => setNotifications([])}
                                className="w-full py-2 text-xs text-red-400/60 hover:text-red-400 transition-colors flex items-center justify-center gap-1"
                            >
                                <Trash2 size={13} /> Limpiar todas las notificaciones
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Topbar;
