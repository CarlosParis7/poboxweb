import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ onOpenModal, onOpenDemoModal, isBusinessPage = false }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    const navLinks = [
        { name: 'Servicios', href: '#servicios' },
        { name: 'Rastreo', href: '#rastreo' },
        { name: 'Contáctenos', href: '#contacto' },
    ];

    const businessNavLinks = [
        { name: 'Solución', href: '#solucion' },
        { name: 'Cómo funciona', href: '#como-funciona' },
        { name: 'Precios', href: '#precios' },
    ];

    useEffect(() => {
        // Check auth state
        const checkAuth = () => {
            const auth = localStorage.getItem('boxexpress_auth');
            setIsAuthenticated(!!auth);
        };

        checkAuth();
        // Listen for storage events (optional, but good for multi-tab sync)
        window.addEventListener('storage', checkAuth);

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
            window.removeEventListener('storage', checkAuth);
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

    return (
        <header className="sticky top-6 z-40 mx-auto w-full max-w-7xl px-4 md:px-8">
            <nav className="glass rounded-[28px] px-6 py-4 flex items-center relative transition-all">
                <div className="flex items-center gap-6">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 bg-white rounded-sm" />
                        </div>
                        BoxExpress
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center bg-white/5 rounded-full p-1 border border-white/10 h-8">
                        <Link
                            to="/"
                            className={`subpixel-antialiased px-3 h-full flex items-center justify-center rounded-full text-xs font-medium transition-all ${!isBusinessPage ? 'bg-white/10 text-white shadow-sm' : 'text-text-muted hover:text-white'}`}
                        >
                            Para Clientes
                        </Link>
                        <Link
                            to="/empresas"
                            className={`subpixel-antialiased px-3 h-full flex items-center justify-center rounded-full text-xs font-medium transition-all ${isBusinessPage ? 'bg-primary text-white shadow-[0_0_10px_rgba(47,123,255,0.3)]' : 'text-text-muted hover:text-white'}`}
                        >
                            Para Empresas
                        </Link>
                    </nav>
                </div>

                <nav className="hidden md:flex items-center gap-8 ml-auto mr-8">
                    {(isBusinessPage ? businessNavLinks : navLinks).map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => !isBusinessPage && handleNavClick(e, link.href)}
                            className={`text-sm font-medium transition-colors ${activeSection === link.href.substring(1)
                                ? 'text-primary'
                                : 'text-text-muted hover:text-white'
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-4">
                    {/* Auth Link */}
                    {!isBusinessPage && (
                        <Link
                            to={isAuthenticated ? "/client/dashboard" : "/login"}
                            className="text-sm font-medium text-text-muted hover:text-white transition-colors flex items-center gap-2"
                        >
                            {isAuthenticated ? (
                                <>
                                    <User size={16} />
                                    Mi cuenta
                                </>
                            ) : (
                                "Iniciar sesión"
                            )}
                        </Link>
                    )}

                    {/* CTA */}
                    {isBusinessPage ? (
                        <button
                            onClick={onOpenDemoModal}
                            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10"
                        >
                            Solicitar demo
                        </button>
                    ) : (
                        <button
                            onClick={onOpenModal}
                            className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] group"
                        >
                            Abrir casillero gratis
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-text-main p-1 ml-auto"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="absolute top-full left-0 right-0 mt-4 p-4 glass rounded-[24px] flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4">
                        {/* Auth Link Mobile */}
                        {!isBusinessPage && (
                            <Link
                                to={isAuthenticated ? "/client/dashboard" : "/login"}
                                className="text-base font-medium py-2 border-b border-white/5 text-text-muted hover:text-white flex items-center gap-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {isAuthenticated ? (
                                    <>
                                        <User size={18} />
                                        Mi cuenta
                                    </>
                                ) : (
                                    "Iniciar sesión"
                                )}
                            </Link>
                        )}

                        {/* Nav Links */}
                        {(isBusinessPage ? businessNavLinks : navLinks).map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`text-base font-medium py-2 border-b border-white/5 last:border-0 ${activeSection === link.href.substring(1)
                                    ? 'text-white'
                                    : 'text-text-muted hover:text-white'
                                    }`}
                                onClick={(e) => {
                                    if (!isBusinessPage) handleNavClick(e, link.href);
                                    else setIsMenuOpen(false);
                                }}
                            >
                                {link.name}
                            </a>
                        ))}

                        {isBusinessPage && (
                            <button
                                onClick={() => { onOpenDemoModal(); setIsMenuOpen(false); }}
                                className="w-full flex items-center justify-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-semibold border border-white/10"
                            >
                                Solicitar demo
                            </button>
                        )}

                        {!isBusinessPage && (
                            <button
                                onClick={() => { onOpenModal(); setIsMenuOpen(false); }}
                                className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold mt-2"
                            >
                                Abrir casillero gratis
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
