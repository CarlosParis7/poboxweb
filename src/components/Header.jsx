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
        { name: 'Tarifas', href: '#tarifas' },
        { name: 'Rastreo', href: '#rastreo' },
    ];

    const businessNavLinks = [
        { name: 'Soluciones', href: '#soluciones' },
        { name: 'Beneficios', href: '#beneficios' },
        { name: 'Contacto', href: '#contacto' },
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
        <header className="sticky top-0 z-50 w-full">
            <nav className="w-full glass border-b border-white/5 bg-[#0b1220]/80 backdrop-blur-md">
                <div className="mx-auto w-full max-w-7xl px-4 py-4 flex items-center justify-between relative">
                    <div className="flex items-center gap-6">
                        {/* Logo */}
                        <Link to="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <div className="w-4 h-4 bg-white rounded-sm" />
                            </div>
                            BoxExpress
                        </Link>

                        {/* Toggle Switch */}
                        <div className="hidden md:flex flex-col items-center mr-8">
                            <span className="text-[10px] uppercase tracking-wider text-text-muted mb-1 font-semibold">Estás viendo:</span>
                            <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10 h-9 relative">
                                <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full transition-all duration-300 ${isBusinessPage ? 'left-[calc(50%+2px)]' : 'left-1'}`} />
                                <Link to="/" className={`relative z-10 w-24 h-full flex items-center justify-center rounded-full text-xs font-medium transition-all ${!isBusinessPage ? 'text-white' : 'text-text-muted hover:text-white'}`}>
                                    Clientes
                                </Link>
                                <Link to="/empresas" className={`relative z-10 w-24 h-full flex items-center justify-center rounded-full text-xs font-medium transition-all ${isBusinessPage ? 'text-white' : 'text-text-muted hover:text-white'}`}>
                                    Empresas
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 ml-auto mr-8">
                        {(isBusinessPage ? businessNavLinks : navLinks).map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => !isBusinessPage && handleNavClick(e, link.href)}
                                className={`text-sm font-medium transition-colors ${activeSection === link.href.substring(1) ? 'text-primary' : 'text-text-muted hover:text-white'}`}
                            >
                                {link.name}
                            </a>
                        ))}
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
                                <button onClick={onOpenDemoModal} className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-primary/20">
                                    Solicitar demo
                                </button>
                            </>
                        ) : (
                            <button onClick={onOpenModal} className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-primary/20 group">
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
                                <button onClick={() => { onOpenDemoModal(); setIsMenuOpen(false); }} className="w-full flex items-center justify-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-semibold border border-white/10">
                                    Solicitar demo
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
