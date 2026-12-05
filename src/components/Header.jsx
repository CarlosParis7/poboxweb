import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BRAND } from '../config/business';

const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Tarifas', href: '#tarifas' },
    { name: 'Rastreo', href: '#rastreo' },
    { name: 'Contacto', href: '#contacto' },
];

export const BrandLogo = () => (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label={`${BRAND.name} — inicio`}>
        <div className="w-8 h-8 bg-primary rounded-[10px] flex items-center justify-center shadow-[0_0_12px_rgba(47,123,255,0.35)] group-hover:shadow-[0_0_18px_rgba(47,123,255,0.5)] transition-shadow duration-200">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="1" y="5" width="14" height="9" rx="1.5" fill="white" fillOpacity="0.95" />
                <path d="M4 5V4a4 4 0 018 0v1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="6" y="8" width="4" height="2.5" rx="0.75" fill="#2F7BFF" />
            </svg>
        </div>
        <span className="text-[1.15rem] font-display font-bold tracking-tight text-white">{BRAND.name}</span>
    </Link>
);

const Header = ({ onOpenModal }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const { user, role } = useAuth();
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
        if (!element) return;
        e.preventDefault();
        window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
        window.history.pushState(null, '', href);
        setIsMenuOpen(false);
    };

    const accountLink = (className, iconSize) => (
        <Link to={user ? accountHref : '/login'} className={className} onClick={() => setIsMenuOpen(false)}>
            {user ? <><User size={iconSize} /> Mi cuenta</> : 'Iniciar sesión'}
        </Link>
    );

    return (
        <header className="sticky top-0 z-50 w-full">
            <nav aria-label="Principal" className="w-full border-b border-white/5 bg-[#0b1220]/80 backdrop-blur-md">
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
                                    {link.name}
                                </a>
                            );
                        })}
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        {accountLink('px-4 py-2 rounded-xl text-sm font-medium text-white border border-white/10 hover:bg-white/5 transition-colors flex items-center gap-2', 16)}
                        <button
                            onClick={onOpenModal}
                            className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-[0_2px_12px_rgba(47,123,255,0.25)] hover:shadow-[0_4px_20px_rgba(47,123,255,0.38)] hover:-translate-y-px"
                        >
                            Abrir casillero gratis
                        </button>
                    </div>

                    {/* Mobile */}
                    <button
                        className="md:hidden text-text-main p-1 ml-auto"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>

                    {isMenuOpen && (
                        <div id="mobile-menu" className="absolute top-full left-0 right-0 border-t border-white/10 bg-[#0b1220] p-4 flex flex-col gap-4 md:hidden shadow-2xl">
                            {accountLink('text-base font-medium py-2 border-b border-white/5 text-text-muted hover:text-white flex items-center gap-2', 18)}
                            {navLinks.map((link) => (
                                <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)}
                                    className="text-base font-medium py-2 border-b border-white/5 last:border-0 text-text-muted hover:text-white">
                                    {link.name}
                                </a>
                            ))}
                            <button
                                onClick={() => { onOpenModal(); setIsMenuOpen(false); }}
                                className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold mt-2"
                            >
                                Abrir casillero gratis <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
