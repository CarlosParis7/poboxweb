import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../config/supabase';
import AuthLayout, { AuthHeading, GoogleButton } from './AuthLayout';
import { useT } from '../../i18n/prefs';

const ease = [0.22, 1, 0.36, 1];
const inputClass =
    'w-full bg-white/[0.04] border border-white/[0.09] rounded-xl pl-11 pr-4 py-3 text-white text-sm ' +
    'focus:border-primary/60 focus:bg-white/[0.06] focus:outline-none focus:shadow-[0_0_0_3px_rgba(23,126,249,0.10)] ' +
    'transition-all duration-200 placeholder:text-white/20';
const labelClass = 'text-sm font-medium text-white/70';

const Field = ({ id, label, icon: Icon, children }) => (
    <div className="space-y-1.5">
        <label htmlFor={id} className={labelClass}>{label}</label>
        <div className="relative">
            <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" />
            {children}
        </div>
    </div>
);

// Al confirmar el correo, la base de datos le crea su ficha y su casillero BOXU####.
const Register = () => {
    // Viene de la etiqueta de la portada con el nombre ya escrito.
    const [form, setForm] = useState(() => ({ name: new URLSearchParams(window.location.search).get('nombre')?.slice(0, 80) ?? '', email: '', password: '' }));
    const [show, setShow] = useState(false);
    const [state, setState] = useState('idle'); // idle | loading | success
    const [error, setError] = useState(null);
    const t = useT();
    const bind = (k) => ({ value: form[k], onChange: (e) => setForm(f => ({ ...f, [k]: e.target.value })) });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if (form.password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
        setState('loading');
        const { data, error: err } = await supabase.auth.signUp({
            email: form.email.trim(),
            password: form.password,
            options: { data: { name: form.name.trim() }, emailRedirectTo: `${window.location.origin}/login` },
        });
        // Correo ya registrado: Supabase responde "éxito" sin enviar nada (identities vacío).
        if (err || (data?.user && data.user.identities?.length === 0)) {
            setError(err && !err.message?.includes('already registered')
                ? 'No pudimos crear tu cuenta. Intenta de nuevo.'
                : 'Ese correo ya tiene cuenta. Inicia sesión o usa "¿Olvidaste tu contraseña?".');
            return setState('idle');
        }
        setState('success');
    };

    return (
        <AuthLayout>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
                {state === 'success' ? (
                    <div>
                        <div className="w-16 h-16 mb-6 bg-primary/10 border border-primary/25 rounded-full flex items-center justify-center text-primary">
                            <CheckCircle size={28} strokeWidth={1.5} />
                        </div>
                        <AuthHeading title={t('Revisa tu correo')} subtitle={t('Enviamos un enlace a {email}. Confírmalo y tu casillero en Miami se activa al instante.', form)} />
                        <Link to="/login" className="inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">{t('Ir a iniciar sesión')}</Link>
                    </div>
                ) : (
                    <>
                        <AuthHeading title={t('Abre tu casillero')} subtitle={t('Gratis y sin mensualidades. Toma menos de un minuto.')} />
                        <GoogleButton label="Registrarme con Google" />

                        {error && (
                            <p role="alert" className="flex items-start gap-3 p-3.5 rounded-xl bg-danger/10 border border-danger/20 text-danger text-[13px] leading-snug mb-5">
                                <AlertTriangle size={16} className="shrink-0 mt-0.5" /> {t(error)}
                            </p>
                        )}

                        <form onSubmit={onSubmit} className="space-y-4">
                            <Field id="reg-name" label={t('Nombre completo')} icon={User}>
                                <input id="reg-name" required autoComplete="name" placeholder={t('Como aparece en tu cédula')} className={inputClass} {...bind('name')} />
                            </Field>
                            <Field id="reg-email" label={t('Correo electrónico')} icon={Mail}>
                                <input id="reg-email" type="email" required autoComplete="email" placeholder={t('tucorreo@ejemplo.com')} className={inputClass} {...bind('email')} />
                            </Field>
                            <Field id="reg-password" label={t('Contraseña')} icon={Lock}>
                                <input id="reg-password" type={show ? 'text' : 'password'} required autoComplete="new-password" placeholder={t('Mínimo 8 caracteres')} className={`${inputClass} pr-11`} {...bind('password')} />
                                <button type="button" onClick={() => setShow(v => !v)} aria-label={t(show ? 'Ocultar contraseña' : 'Mostrar contraseña')}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors">
                                    {show ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </Field>

                            <button type="submit" disabled={state === 'loading'}
                                className="w-full bg-primary hover:bg-primary-glow text-snow font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(23,126,249,0.22)] hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0 mt-2">
                                {state === 'loading'
                                    ? <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                    : t('Crear mi casillero')}
                            </button>
                        </form>

                        <p className="mt-8 text-sm text-text-muted">
                            {t('¿Ya tienes cuenta?')}{' '}
                            <Link to="/login" className="text-white font-bold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors">{t('Inicia sesión')}</Link>
                        </p>
                        <p className="mt-3 text-xs text-text-faint flex items-center gap-1.5">
                            <ShieldCheck size={12} /> {t('Tus datos viajan cifrados.')}{' '}
                            <Link to="/privacidad" className="underline underline-offset-2 hover:text-white">{t('Política de privacidad')}</Link>
                        </p>
                    </>
                )}
            </motion.div>
        </AuthLayout>
    );
};

export default Register;
