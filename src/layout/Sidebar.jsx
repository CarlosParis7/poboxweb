import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Users, FileText, LogOut, X, Building2, ScanBarcode, Megaphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';

const Sidebar = ({ isOpen, onClose }) => {
    const { signOut } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut();
        } catch (e) {
            console.warn('Logout error (ignored):', e);
        }
        navigate('/login', { replace: true });
    };

    const links = [
        { to: "/app/dashboard", icon: LayoutDashboard, label: "Dashboard" },
        { to: "/app/reception", icon: ScanBarcode, label: "Recepción" },
        { to: "/app/packages", icon: Package, label: "Paquetes" },
        { to: "/app/customers", icon: Users, label: "Clientes" },
        { to: "/app/invoices", icon: FileText, label: "Facturas" },
        { to: "/app/providers", icon: Building2, label: "Proveedores" },
        { to: "/app/offers", icon: Megaphone, label: "Ofertas" },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm animate-in fade-in"
                    onClick={onClose}
                />
            )}

            <aside className={`
                w-64 h-screen bg-surface-sunken border-r border-white/10 flex flex-col 
                fixed inset-y-0 left-0 z-50 lg:static lg:z-auto
                transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Logo */}
                <div className="h-20 flex items-center px-8 border-b border-white/10">
                    <Logo size="sm" className="text-white" />
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 px-1.5 py-0.5 rounded">Admin</span>
                    {/* Close button for mobile */}
                    <button onClick={onClose} aria-label="Cerrar menú" className="ml-auto lg:hidden text-text-muted hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* Nav */}
                <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={() => onClose()}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                                ${isActive
                                    ? 'bg-primary text-snow shadow-[0_0_20px_rgba(23,126,249,0.3)]'
                                    : 'text-text-muted hover:text-white hover:bg-white/5'}
                            `}
                        >
                            <link.icon size={20} />
                            <span className="font-medium">{link.label}</span>
                        </NavLink>
                    ))}
                </nav>


                {/* User Profile / Logout */}
                <div className="p-4 border-t border-white/10">
                    <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 text-text-muted hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium">Cerrar Sesión</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
