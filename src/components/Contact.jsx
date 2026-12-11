import React, { useState } from 'react';
import { CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND, CONTACT, whatsappUrl } from '../config/business';
import { useT } from '../i18n/prefs';

const ease = [0.22, 1, 0.36, 1];

const CONTACT_POINTS = [
    {
        Icon: Phone,
        label: 'Soporte directo',
        value: 'Habla con un asesor en WhatsApp',
        href: whatsappUrl(),
        color: '#25D366',
    },
    {
        Icon: Mail,
        label: 'Email',
        value: CONTACT.email,
        href: `mailto:${CONTACT.email}`,
        color: null,
    },
    {
        Icon: MapPin,
        label: 'Ubicación',
        value: BRAND.city,
        href: null,
        color: null,
    },
];

const inputClass =
    'w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-4 py-3 text-white text-sm ' +
    'focus:border-primary/60 focus:bg-white/[0.06] focus:outline-none focus:shadow-[0_0_0_3px_rgba(23,126,249,0.10)] ' +
    'transition-all duration-200 placeholder:text-white/25';

const Contact = () => {
    const [formState, setFormState] = useState('idle');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const t = useT();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // El mensaje llega al WhatsApp del negocio, ya redactado.
    const handleSubmit = (e) => {
        e.preventDefault();
        const text = `${t('Hola, soy {name} ({email}).', formData)}\n\n${formData.message}`;
        window.open(whatsappUrl(text), '_blank', 'noopener');
        setFormState('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormState('idle'), 6000);
    };

    return (
        <section id="contacto" className="py-16 md:py-28 relative">
            <div className="container mx-auto px-6 md:px-4 max-w-7xl">

                <div className="grid md:grid-cols-[1fr_1.1fr] gap-12 md:gap-20 items-start">

                    {/* Left: info */}
                    <motion.div
                    >
                        <h2
                            className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em] mb-5"
                            style={{ textWrap: 'balance' }}
                        >
                            {t('¿Tienes dudas sobre tu envío?')}
                        </h2>
                        <p className="text-text-muted text-base md:text-lg leading-relaxed mb-10 max-w-[42ch]" style={{ textWrap: 'pretty' }}>
                            {t('Escríbenos con tu número de guía o cuéntanos lo que necesitas. Un asesor real te responde, no un bot.')}
                        </p>

                        <div className="space-y-6">
                            {CONTACT_POINTS.map(({ Icon, label, value, href, color }, i) => (
                                <motion.div
                                    key={i}
                                    className="flex items-start gap-4"
                                >
                                    <div className="mt-0.5 w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.07] flex items-center justify-center text-primary/70 shrink-0">
                                        <Icon size={17} strokeWidth={1.75} />
                                    </div>
                                    <div>
                                        <span className="text-sm text-text-faint block mb-0.5">
                                            {t(label)}
                                        </span>
                                        {href ? (
                                            <a
                                                href={href}
                                                target={href.startsWith('http') ? '_blank' : undefined}
                                                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                                                className="text-sm font-medium text-text-muted hover:text-white transition-colors duration-150"
                                                style={color ? { color } : undefined}
                                            >
                                                {t(value)}
                                            </a>
                                        ) : (
                                            <span className="text-sm text-text-muted">{value}</span>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: form */}
                    <motion.div
                    >
                        <AnimatePresence mode="wait">
                            {formState === 'success' ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.3, ease }}
                                    className="flex flex-col items-center justify-center text-center py-16 px-8 border border-white/[0.08] rounded-2xl bg-white/[0.02]"
                                >
                                    <div className="w-12 h-12 rounded-full bg-green-500/15 border border-green-500/25 flex items-center justify-center mb-4">
                                        <CheckCircle2 size={22} className="text-green-400" />
                                    </div>
                                    <h3 className="text-white font-bold text-lg mb-2">{t('Te abrimos WhatsApp')}</h3>
                                    <p className="text-text-muted text-sm max-w-[30ch]">
                                        {t('Tu mensaje ya va escrito: solo presiona enviar y un asesor te responde.')}
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    onSubmit={handleSubmit}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="space-y-4"
                                >
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label htmlFor="contact-name" className="text-sm font-medium text-white/70">
                                                {t('Nombre')}
                                            </label>
                                            <input
                                                id="contact-name"
                                                required
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder="Juan Pérez"
                                                autoComplete="name"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label htmlFor="contact-email" className="text-sm font-medium text-white/70">
                                                Email
                                            </label>
                                            <input
                                                id="contact-email"
                                                required
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder={t('tucorreo@ejemplo.com')}
                                                autoComplete="email"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label htmlFor="contact-message" className="text-sm font-medium text-white/70">
                                            {t('Mensaje')}
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            rows={5}
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className={`${inputClass} resize-none`}
                                            placeholder={t('Número de guía, cotización, duda sobre aduanas…')}
                                        />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={formState === 'sending'}
                                        whileHover={formState === 'idle' ? { y: -2, boxShadow: '0 12px 32px rgba(23,126,249,0.28)' } : {}}
                                        whileTap={formState === 'idle' ? { scale: 0.98 } : {}}
                                        transition={{ duration: 0.16 }}
                                        className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors duration-200 bg-primary text-snow shadow-[0_4px_20px_rgba(23,126,249,0.22)] disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                                    >
                                        {formState === 'sending' ? (
                                            <span className="flex items-center gap-2">
                                                <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                                {t('Enviando…')}
                                            </span>
                                        ) : (
t('Enviar por WhatsApp')
                                        )}
                                    </motion.button>

                                    <p className="text-center text-[11px] text-white/30 pt-1">
                                        {t('Respuesta en menos de 24 horas hábiles.')}
                                    </p>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
