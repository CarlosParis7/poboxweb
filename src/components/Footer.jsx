import React from 'react';
import { BrandLogo } from './Header';
import { BRAND, CONTACT, whatsappUrl } from '../config/business';
import { STORES } from '../config/stores';
import { useT } from '../i18n/prefs';

const Footer = () => {
    const t = useT();
    return (
        <footer className="w-full py-12 md:py-16 mt-16 md:mt-24 border-t border-white/10 relative z-10 bg-surface-sunken text-sm">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="mb-6"><BrandLogo /></div>
                        <p className="text-text-muted leading-relaxed mb-6">
                            {t('Facilitamos tus compras internacionales con un servicio de casillero rápido, seguro y confiable.')}
                        </p>
                        <div className="flex items-center gap-2 text-white/50">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            {t('Operando en Panamá')}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">{t('Compañía')}</h4>
                        <ul className="space-y-4 text-text-muted">
                            <li><a href="/#inicio" className="hover:text-primary transition-colors">{t('Inicio')}</a></li>
                            <li><a href="/#servicios" className="hover:text-primary transition-colors">{t('Servicios')}</a></li>
                            <li><a href="/#tarifas" className="hover:text-primary transition-colors">{t('Tarifas')}</a></li>
                            <li><a href="/#contacto" className="hover:text-primary transition-colors">{t('Contacto')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">{t('Ayuda')}</h4>
                        <ul className="space-y-4 text-text-muted">
                            <li><a href="/#rastreo" className="hover:text-primary transition-colors">{t('Rastrear paquete')}</a></li>
                            <li><a href="/login" className="hover:text-primary transition-colors">{t('Mi cuenta')}</a></li>
                            <li><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">{t('Soporte por WhatsApp')}</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6">{t('Contacto')}</h4>
                        <ul className="space-y-4 text-text-muted">
                            <li>{t(BRAND.city)}</li>
                            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-primary transition-colors">{CONTACT.email}</a></li>
                            <li><a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`} className="hover:text-primary transition-colors">{CONTACT.phone}</a></li>
                        </ul>
                    </div>
                </div>

                <p className="mb-8 text-text-muted leading-loose">
                    {t('Compra en')}{' '}
                    {STORES.map((st, i) => (
                        <span key={st.slug}>
                            <a href={`/envios/${st.slug}`} className="text-white/80 hover:text-primary transition-colors">{st.name}</a>
                            {i < STORES.length - 2 ? ', ' : i === STORES.length - 2 ? ` ${t('y')} ` : ''}
                        </span>
                    ))}{' '}
                    {t('y recíbelo en Panamá.')}
                </p>
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-text-muted/60">
                    <p>© {new Date().getFullYear()} {BRAND.name}. {t('Todos los derechos reservados.')}</p>
                    <a href="/privacidad" className="hover:text-primary transition-colors">{t('Política de privacidad')}</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
