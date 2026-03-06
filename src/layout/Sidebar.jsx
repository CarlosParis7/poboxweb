import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Users, FileText, BarChart3, Settings, Box, LogOut, X, TrendingUp, Building2, FolderOpen, Lock } from 'lucide-react';
import { useFeatures } from '../context/FeatureContext';
import { useAuth } from '../context/AuthContext';
import { ROUTE_FEATURE_MAP, FEATURE_LABELS } from '../config/featureConfig';

const Sidebar = ({ isOpen, onClose }) => {
    const { hasFeature, plan } = useFeatures();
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
        { to: "/app/packages", icon: Package, label: "Paquetes" },
        { to: "/app/customers", icon: Users, label: "Clientes" },
        { to: "/app/providers", icon: Building2, label: "Proveedores" },
        { to: "/app/quotes", icon: FileText, label: "Cotizaciones" },
        { to: "/app/operations", icon: TrendingUp, label: "Operaciones" },
        { to: "/app/documents", icon: FolderOpen, label: "Documentos" },
        { to: "/app/invoices", icon: FileText, label: "Facturas" },
        { to: "/app/reports", icon: BarChart3, label: "Reportes" },
        { to: "/app/settings", icon: Settings, label: "Configuración" },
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
                w-64 h-screen bg-[#0B1220] border-r border-white/10 flex flex-col 
                fixed inset-y-0 left-0 z-50 lg:static lg:z-auto
                transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Logo */}
                <div className="h-20 flex items-center px-8 border-b border-white/10">
                    <Box className="w-8 h-8 text-primary mr-3" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                        BoxExpress
                    </span>
                    {/* Close button for mobile */}
                    <button onClick={onClose} className="ml-auto lg:hidden text-text-muted hover:text-white">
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
                                    ? 'bg-primary text-white shadow-[0_0_20px_rgba(47,123,255,0.3)]'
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
