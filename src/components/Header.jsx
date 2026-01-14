import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const Header = ({ onOpenModal, onOpenDemoModal }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Inicio', href: '#inicio' },
        { name: 'Nosotros', href: '#nosotros' },
        { name: 'Servicios', href: '#servicios' },
        { name: 'Rastreo', href: '#rastreo' },
        { name: 'Contáctenos', href: '#contacto' },
    ];

    return (
        <header className="sticky top-6 z-40 mx-auto w-full max-w-7xl px-4 md:px-8">
            <nav className="glass rounded-[28px] px-6 py-4 flex items-center justify-between relative transition-all">
                {/* Logo */}
                <a href="#inicio" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-sm" />
                    </div>
                    BoxExpress
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-text-muted hover:text-white transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* CTA Desktop */}
                <button
                    onClick={onOpenDemoModal}
                    className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10"
                >
                    Solicitar demo
                </button>
                <button
                    onClick={onOpenModal}
                    className="hidden md:flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(47,123,255,0.3)] hover:shadow-[0_0_30px_rgba(47,123,255,0.5)] group"
                >
                    Abrir casillero gratis
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-text-main p-1"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="absolute top-full left-0 right-0 mt-4 p-4 glass rounded-[24px] flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-base font-medium text-text-muted hover:text-white py-2 border-b border-white/5 last:border-0"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <button
                            onClick={() => { onOpenDemoModal(); setIsMenuOpen(false); }}
                            className="w-full flex items-center justify-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-semibold border border-white/10"
                        >
                            Solicitar demo
                        </button>
                        <button
                            onClick={() => { onOpenModal(); setIsMenuOpen(false); }}
                            className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold mt-2"
                        >
                            Abrir casillero gratis
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
