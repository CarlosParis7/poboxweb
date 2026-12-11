import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { LayoutDashboard, Package, FileText, User, LogOut, Menu, X, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { showLocker } from '../utils/scan';
import WhatsAppPrompt from '../components/WhatsAppPrompt';
import InstallApp from '../components/InstallApp';
import { useT } from '../i18n/prefs';

const links = [
    { to: '/client/dashboard', icon: LayoutDashboard, label: 'Panel' },
    { to: '/client/packages', icon: Package, label: 'Mis Paquetes' },
    { to: '/client/invoices', icon: FileText, label: 'Facturación' },
    { to: '/client/profile', icon: User, label: 'Mi Cuenta' },
];

const initials = (name = '') => name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'UB';

const ClientLayout = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const { signOut, profile, user, role } = useAuth();
    const t = useT();
    const name = profile?.name || user?.email || t('Cliente');
    const locker = showLocker(profile?.locker_id);

    const track = (e) => {
        e.preventDefault();
        const q = new FormData(e.currentTarget).get('q')?.trim();
        navigate(q ? `/client/packages?q=${encodeURIComponent(q)}` : '/client/packages');
    };

    const handleLogout = async () => {
        try { await signOut(); } catch (e) { console.warn('Logout error (ignored):', e); }
        navigate('/login', { replace: true });
    };

    const Avatar = ({ className = 'w-10 h-10 text-sm' }) => profile?.avatar_url
        ? <img src={profile.avatar_url} alt="" className={`rounded-full object-cover shrink-0 ${className}`} />
        : <span className={`rounded-full bg-primary text-snow font-bold flex items-center justify-center shrink-0 ${className}`}>{initials(name)}</span>;

    return (
        <div className="min-h-screen bg-background font-sans text-white flex selection:bg-primary selection:text-white">
            {open && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setOpen(false)} />}

            <aside className={`w-64 h-screen bg-surface-sunken border-r border-white/10 flex flex-col fixed inset-y-0 left-0 z-50 lg:sticky lg:top-0 transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="h-20 flex items-center px-6 border-b border-white/10">
                    <Logo size="sm" className="text-white" />
                    <button onClick={() => setOpen(false)} aria-label={t('Cerrar menú')} className="ml-auto lg:hidden text-text-muted hover:text-white"><X size={20} /></button>
                </div>

                <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                    {links.map(({ to, icon: Icon, label }) => (
                        <NavLink key={to} to={to} onClick={() => setOpen(false)}
                            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl text-[15px] font-medium transition-colors ${isActive ? 'bg-primary text-snow shadow-[0_0_18px_rgba(23,126,249,0.3)]' : 'text-text-muted hover:text-white hover:bg-white/5'}`}>
                            <Icon size={19} /> {t(label)}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-3 border-t border-white/10 space-y-1">
                    <NavLink to="/client/profile" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] transition-colors">
                        <Avatar />
                        <span className="min-w-0">
                            <span className="block text-sm font-semibold truncate">{name}</span>
                            <span className="block text-xs text-text-muted font-mono">{locker || t('Asignando casillero…')}</span>
                        </span>
                    </NavLink>
                    <InstallApp />
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <LogOut size={18} /> {t('Cerrar sesión')}
                    </button>
                </div>
            </aside>

            <div className="flex-1 min-w-0 flex flex-col">
                <header className="h-16 lg:h-20 border-b border-white/10 bg-background/80 backdrop-blur-md sticky top-0 z-30 flex items-center px-4 lg:px-8">
                    <button onClick={() => setOpen(true)} aria-label={t('Abrir menú')} className="lg:hidden p-2 -ml-2 text-white/70 hover:text-white"><Menu size={22} /></button>
                    <Logo size="sm" className="text-white lg:hidden ml-2" />
                    <form role="search" onSubmit={track} className="hidden sm:flex items-center gap-2 ml-auto lg:ml-0 w-full max-w-sm bg-white/[0.04] border border-white/10 rounded-xl px-3.5 focus-within:border-primary/60 transition-colors">
                        <Search size={16} className="text-white/35 shrink-0" />
                        <input name="q" type="search" aria-label={t('Buscar por tracking')} placeholder={t('Buscar por tracking…')} className="w-full bg-transparent py-2.5 text-sm placeholder-white/30 focus:outline-none" />
                    </form>
                    <div className="ml-auto pl-3"><Avatar /></div>
                </header>

                <main className="flex-1 p-4 md:p-8">
                    <Outlet />
                </main>
                {role === 'client' && profile?.id && !profile.phone && <WhatsAppPrompt name={name} locker={locker} />}
            </div>
        </div>
    );
};

export default ClientLayout;
