import React from 'react';
import { Outlet, NavLink, useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, LogOut, Settings, BarChart3, Box, Bell, Search, Menu } from 'lucide-react';

const DemoSidebar = ({ type }) => {
    const isBusiness = type === 'business';
    const basePath = isBusiness ? '/demo/empresa' : '/demo/cliente';

    const links = isBusiness ? [
        { to: `${basePath}/dashboard`, icon: LayoutDashboard, label: "Dashboard" },
        { to: `${basePath}/analytics`, icon: BarChart3, label: "Analítica" },
        { to: `${basePath}/settings`, icon: Settings, label: "Configuración" },
    ] : [
        { to: `${basePath}/dashboard`, icon: LayoutDashboard, label: "Mi Casillero" },
        { to: `${basePath}/profile`, icon: Users, label: "Perfil" },
        { to: `${basePath}/settings`, icon: Settings, label: "Ajustes" },
    ];

    return (
        <aside className="w-64 h-screen bg-slate-900 border-r border-slate-800 hidden lg:flex flex-col sticky top-0 text-slate-300">
            <div className="h-16 flex items-center px-6 border-b border-slate-800">
                <Box className="w-6 h-6 text-blue-500 mr-2" />
                <span className="text-lg font-bold text-white">BoxExpress</span>
                <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-500 border border-blue-500/20">
                    DEMO
                </span>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-1">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
                            ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                                : 'hover:bg-slate-800 hover:text-white'}
                        `}
                    >
                        <link.icon size={18} />
                        <span className="font-medium text-sm">{link.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <Link to="/demo/login" className="flex items-center gap-3 w-full px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-sm">
                    <LogOut size={18} />
                    <span className="font-medium">Salir de Demo</span>
                </Link>
            </div>
        </aside>
    );
};

const DemoHeader = () => (
    <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 sticky top-0 z-20">
        <div className="flex items-center gap-3 lg:hidden">
            <button className="text-slate-400"><Menu size={20} /></button>
            <span className="font-bold text-white">BoxExpress</span>
        </div>

        <div className="flex-1 max-w-md hidden md:block mx-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                    type="text"
                    placeholder="Buscar..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-full pl-9 pr-4 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    readOnly
                />
            </div>
        </div>

        <div className="flex items-center gap-4">
            <button className="relative text-slate-400 hover:text-white">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
        </div>
    </header>
);

const DemoLayout = ({ type }) => {
    return (
        <div className="min-h-screen bg-slate-950 flex font-sans text-slate-200">
            <DemoSidebar type={type} />
            <div className="flex-1 flex flex-col min-h-screen">
                <DemoHeader />
                <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DemoLayout;
