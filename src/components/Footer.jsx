import React from 'react';
import { Package } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full py-12 md:py-16 mt-16 md:mt-24 border-t border-white/10 relative z-10 bg-[#0B1220] text-sm">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 text-white font-bold text-xl mb-6">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <Package className="text-white w-5 h-5" />
                            </div>
                            BoxExpress
                        </div>
                        <p className="text-text-muted leading-relaxed mb-6">
                            Facilitamos tus compras internacionales con un servicio de casillero rápido, seguro y confiable.
                        </p>
                        <div className="flex items-center gap-2 text-white/50">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Operando en Panamá
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Compañía</h4>
                        <ul className="space-y-4 text-text-muted">
                            <li><a href="#" className="hover:text-primary transition-colors">Inicio</a></li>
                            <li><a href="#servicios" className="hover:text-primary transition-colors">Servicios</a></li>
                            <li><a href="#tarifas" className="hover:text-primary transition-colors">Tarifas</a></li>
                            <li><a href="#about" className="hover:text-primary transition-colors">Nosotros</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Ayuda</h4>
                        <ul className="space-y-4 text-text-muted">
                            <li><a href="#rastreo" className="hover:text-primary transition-colors">Rastrear Paquete</a></li>
                            <li><a href="#contacto" className="hover:text-primary transition-colors">Centro de Ayuda</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Términos y Condiciones</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Contacto</h4>
                        <ul className="space-y-4 text-text-muted">
                            <li>Ciudad de Panamá, Panamá</li>
                            <li><a href="mailto:hola@boxexpress.com" className="hover:text-primary transition-colors">hola@boxexpress.com</a></li>
                            <li>+507 1234-5678</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-text-muted/60">
                    <p>© 2026 BoxExpress. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
