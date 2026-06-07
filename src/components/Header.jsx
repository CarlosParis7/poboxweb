import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = ({ onOpenModal, onOpenDemoModal, isBusinessPage = false }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const { user } = useAuth();
    const isAuthenticated = !!user;
    const navigate = useNavigate();

    const navLinks = [
        { name: 'Servicios', href: '#servicios' },
        { name: 'Tarifas', href: '#tarifas' },
        { name: 'Rastreo', href: '#rastreo' },
    ];

    const businessNavLinks = [
        { name: 'Soluciones', href: '#soluciones' },
        { name: 'Beneficios', href: '#beneficios' },
        { name: 'Contacto', href: '#contacto' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            // Dynamically choose links based on page type
            const links = isBusinessPage ? businessNavLinks : navLinks;
            const sections = links.map(link => link.href.substring(1));
            const scrollPosition = window.scrollY + 100;

            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [isBusinessPage]);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            window.history.pushState(null, '', href);
            setActiveSection(href.substring(1));
            setIsMenuOpen(false);
        }
    };

    const handleDemoAccess = () => {
        navigate('/login');
    };

    return (
        <header className="sticky top-0 z-50 w-full">
            <nav className="w-full glass border-b border-white/5 bg-[#0b1220]/80 backdrop-blur-md">
                <div className="mx-auto w-full max-w-7xl px-4 py-4 flex items-center justify-between relative">
                    <div className="flex items-center gap-6">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2.5 group">
                            <div className="w-8 h-8 bg-primary rounded-[10px] flex items-center justify-center shadow-[0_0_12px_rgba(47,123,255,0.35)] group-hover:shadow-[0_0_18px_rgba(47,123,255,0.5)] transition-shadow duration-200">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                    <rect x="1" y="5" width="14" height="9" rx="1.5" fill="white" fillOpacity="0.95" />
                                    <path d="M4 5V4a4 4 0 018 0v1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                                    <rect x="6" y="8" width="4" height="2.5" rx="0.75" fill="#2F7BFF" />
                                </svg>
                            </div>
                            <span className="text-[1.15rem] font-display font-bold tracking-tight text-white">BoxExpress</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-7 ml-auto mr-8">
                        {(isBusinessPage ? businessNavLinks : navLinks).map((link) => {
                            const active = activeSection === link.href.substring(1);
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => !isBusinessPage && handleNavClick(e, link.href)}
                                    className={`relative text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${active ? 'text-white' : 'text-text-muted hover:text-white'}`}
                                >
                                    {active && (
                                        <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                                    )}
                                    {link.name}
                                </a>
                            );
                        })}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        {!isBusinessPage && (
                            <Link to={isAuthenticated ? "/client/dashboard" : "/login"} className="px-4 py-2 rounded-full text-sm font-medium text-white border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2">
                                {isAuthenticated ? <><User size={16} /> Mi cuenta</> : "Iniciar sesión"}
                            </Link>
                        )}
                        {isBusinessPage ? (
                            <>
                                <a href="#plataforma" className="hidden lg:block text-sm font-medium text-text-muted hover:text-white transition-colors">Ver plataforma</a>
                                <button onClick={handleDemoAccess} className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-primary/20">
                                    Ver Demo Admin
                                </button>
                            </>
                        ) : (
                            <button onClick={onOpenModal} className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-[0_2px_12px_rgba(47,123,255,0.25)] hover:shadow-[0_4px_20px_rgba(47,123,255,0.38)] hover:-translate-y-px">
                                Abrir casillero gratis
                            </button>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button className="md:hidden text-text-main p-1 ml-auto" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>

                    {/* Mobile Menu */}
                    {isMenuOpen && (
                        <div className="absolute top-full left-0 right-0 border-t border-white/10 bg-[#0b1220] p-4 flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4 shadow-2xl">
                            {!isBusinessPage && (
                                <Link to={isAuthenticated ? "/client/dashboard" : "/login"} className="text-base font-medium py-2 border-b border-white/5 text-text-muted hover:text-white flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                                    {isAuthenticated ? <><User size={18} /> Mi cuenta</> : "Iniciar sesión"}
                                </Link>
                            )}
                            {(isBusinessPage ? businessNavLinks : navLinks).map((link) => (
                                <a key={link.name} href={link.href} className="text-base font-medium py-2 border-b border-white/5 last:border-0 text-text-muted hover:text-white" onClick={(e) => { if (!isBusinessPage) handleNavClick(e, link.href); else setIsMenuOpen(false); }}>
                                    {link.name}
                                </a>
                            ))}
                            {isBusinessPage ? (
                                <button onClick={() => { handleDemoAccess(); setIsMenuOpen(false); }} className="w-full flex items-center justify-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-semibold border border-white/10">
                                    Ver Demo Admin
                                </button>
                            ) : (
                                <button onClick={() => { onOpenModal(); setIsMenuOpen(false); }} className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold mt-2">
                                    Abrir casillero gratis <ArrowRight className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
