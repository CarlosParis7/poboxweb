import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, User } from 'lucide-react';
import Logo from './Logo';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BRAND } from '../config/business';
import PrefsToggle from './PrefsToggle';
import { useT } from '../i18n/prefs';

const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Tarifas', href: '#tarifas' },
    { name: 'Rastreo', href: '#rastreo' },
    { name: 'Contacto', href: '#contacto' },
];

export const BrandLogo = () => {
    const t = useT();
    return (
    <Link to="/" className="text-white hover:opacity-90 transition-opacity" aria-label={`${BRAND.name} — ${t('inicio')}`}>
        <Logo />
    </Link>
    );
};

const Header = ({ onOpenModal }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const { user, role } = useAuth();
    const t = useT();
    const accountHref = role === 'admin' ? '/app/dashboard' : '/client/dashboard';

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY + 120;
            const current = navLinks
                .map(l => document.getElementById(l.href.slice(1)))
                .find(el => el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight);
            setActiveSection(current?.id || '');
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        const element = document.querySelector(href);
        e.preventDefault();
        if (!element) return window.location.assign('/' + href); // desde otra página: a la portada
        window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
        window.history.pushState(null, '', href);
        setIsMenuOpen(false);
    };

    const accountLink = (className, iconSize) => (
        <Link to={user ? accountHref : '/login'} className={className} onClick={() => setIsMenuOpen(false)}>
            {user ? <><User size={iconSize} /> {t('Mi cuenta')}</> : t('Iniciar sesión')}
        </Link>
    );

    return (
        <header className="sticky top-0 z-50 w-full">
            <nav aria-label={t('Principal')} className="w-full border-b border-white/5 bg-background/80 backdrop-blur-md">
                <div className="mx-auto w-full max-w-7xl px-4 py-4 flex items-center justify-between relative">
                    <BrandLogo />

                    {/* Desktop */}
                    <div className="hidden md:flex items-center gap-7 ml-auto mr-8">
                        {navLinks.map((link) => {
                            const active = activeSection === link.href.slice(1);
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    aria-current={active ? 'true' : undefined}
                                    className={`text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${active ? 'text-white' : 'text-text-muted hover:text-white'}`}
                                >
                                    {active && <span className="w-1 h-1 rounded-full bg-primary shrink-0" aria-hidden="true" />}
                                    {t(link.name)}
                                </a>
                            );
                        })}
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <PrefsToggle className="-mr-1" />
                        {accountLink('px-4 py-2 rounded-xl text-sm font-medium text-white border border-white/10 hover:bg-white/5 transition-colors flex items-center gap-2', 16)}
                        <button
                            onClick={onOpenModal}
                            className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-snow px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-[0_2px_12px_rgba(23,126,249,0.25)] hover:shadow-[0_4px_20px_rgba(23,126,249,0.38)] hover:-translate-y-px"
                        >
                            {t('Abrir casillero gratis')}
                        </button>
                    </div>

                    {/* Mobile */}
                    <PrefsToggle className="md:hidden ml-auto mr-2" />
                    <button
                        className="md:hidden text-text-main p-1"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? t('Cerrar menú') : t('Abrir menú')}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>

                    {isMenuOpen && (
                        <div id="mobile-menu" className="absolute top-full left-0 right-0 border-t border-white/10 bg-background p-4 flex flex-col gap-4 md:hidden shadow-2xl">
                            {accountLink('text-base font-medium py-2 border-b border-white/5 text-text-muted hover:text-white flex items-center gap-2', 18)}
                            {navLinks.map((link) => (
                                <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)}
                                    className="text-base font-medium py-2 border-b border-white/5 last:border-0 text-text-muted hover:text-white">
                                    {t(link.name)}
                                </a>
                            ))}
                            <button
                                onClick={() => { onOpenModal(); setIsMenuOpen(false); }}
                                className="w-full flex items-center justify-center gap-2 bg-primary text-snow px-6 py-3 rounded-xl font-semibold mt-2"
                            >
                                {t('Abrir casillero gratis')} <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
