import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Box, LayoutDashboard, Package, FileText, User, LogOut, Menu, X, Calculator } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ClientLayout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const { signOut } = useAuth();

    const links = [
        { to: "/client/dashboard", icon: LayoutDashboard, label: "Dashboard" },
        { to: "/client/packages", icon: Package, label: "Mis Paquetes" },
        { to: "/client/invoices", icon: FileText, label: "Facturas" },
        { to: "/client/quoter", icon: Calculator, label: "Cotizador" },
        { to: "/client/profile", icon: User, label: "Mi Perfil" },
    ];

    const handleLogout = async () => {
        try {
            await signOut();
        } catch (e) {
            console.warn('Logout error (ignored):', e);
        }
        navigate('/login', { replace: true });
    };

    return (
        <div className="min-h-screen bg-[#020617] font-sans text-white selection:bg-primary selection:text-white pb-20 md:pb-0">
            {/* Topbar */}
            <header className="h-16 md:h-20 border-b border-white/10 bg-[#0B1220]/80 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 h-full flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Box className="text-primary w-6 h-6 md:w-8 md:h-8" />
                        <span className="text-lg md:text-xl font-bold">BoxExpress <span className="text-primary text-xs ml-1 bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">CLIENTE</span></span>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className={({ isActive }) => `
                                    flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                                    ${isActive
                                        ? 'bg-primary text-white shadow-[0_0_15px_rgba(47,123,255,0.4)]'
                                        : 'text-text-muted hover:text-white hover:bg-white/5'}
                                `}
                            >
                                <link.icon size={16} />
                                {link.label}
                            </NavLink>
                        ))}
                        <div className="w-[1px] h-6 bg-white/10 mx-2" />
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all"
                        >
                            <LogOut size={16} />
                            Salir
                        </button>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 text-white/70 hover:text-white"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Drawer */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 bg-[#020617] pt-20 px-4 md:hidden animate-in slide-in-from-top-10">
                    <nav className="flex flex-col gap-2">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                onClick={() => setIsMenuOpen(false)}
                                className={({ isActive }) => `
                                    flex items-center gap-3 px-4 py-4 rounded-xl text-base font-medium transition-all
                                    ${isActive
                                        ? 'bg-primary/20 text-primary border border-primary/20'
                                        : 'bg-white/5 text-text-muted border border-white/5'}
                                `}
                            >
                                <link.icon size={20} />
                                {link.label}
                            </NavLink>
                        ))}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-4 rounded-xl text-base font-medium bg-red-500/10 text-red-500 border border-red-500/20 mt-4"
                        >
                            <LogOut size={20} />
                            Cerrar Sesión
                        </button>
                    </nav>
                </div>
            )}

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 relative z-0">
                {/* Glow Background */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

                <div className="relative z-10">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default ClientLayout;
