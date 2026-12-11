import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { saveWhatsApp } from '../data/supabaseData';
import { useAuth } from '../context/AuthContext';
import { addressText } from '../config/business';
import { toWhatsApp } from '../utils/phone';
import { useT } from '../i18n/prefs';

// Al entrar al portal sin teléfono: pide el WhatsApp y le enviamos su dirección de Miami.
const WhatsAppPrompt = ({ name, locker }) => {
    const [open, setOpen] = useState(() => !sessionStorage.getItem('wa-prompt-skip'));
    const [phone, setPhone] = useState('');
    const [state, setState] = useState('idle'); // idle | saving | sent | saved
    const [error, setError] = useState(null);
    const { reloadProfile } = useAuth();
    const t = useT();
    if (!open) return null;

    const close = () => { sessionStorage.setItem('wa-prompt-skip', '1'); setOpen(false); };
    const digits = toWhatsApp(phone);

    const submit = async (e) => {
        e.preventDefault();
        if (!digits) return setError(t('Escribe tu número completo, por ejemplo 6123-4567.'));
        setError(null);
        setState('saving');
        try {
            const data = await saveWhatsApp(digits);
            sessionStorage.setItem('wa-prompt-skip', '1');
            setState(data.sent ? 'sent' : 'saved');
        } catch (err) {
            setState('idle');
            setError(t(err.message === 'session'
                ? 'Tu sesión expiró. Cierra sesión y vuelve a entrar.'
                : 'No pudimos guardar tu número. Intenta de nuevo.'));
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-labelledby="wa-title">
            <div className="relative w-full max-w-md bg-surface border border-white/10 rounded-2xl p-7 shadow-2xl">
                <button onClick={close} aria-label={t('Cerrar')} className="absolute top-4 right-4 p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5">
                    <X size={18} />
                </button>

                {state === 'sent' || state === 'saved' ? (
                    <>
                        <h2 id="wa-title" className="font-display text-2xl font-extrabold tracking-[-0.02em]">
                            {t(state === 'sent' ? 'Revisa tu WhatsApp' : 'Número guardado')}
                        </h2>
                        <p className="mt-3 text-text-muted leading-relaxed">
                            {t(state === 'sent'
                                ? 'Te enviamos tu dirección de Miami. Guárdala para usarla en tus compras.'
                                : 'Ya lo tenemos para contactarte sobre tus paquetes. Si quieres, guarda tu dirección en tu propio chat de WhatsApp:')}
                        </p>
                        {state === 'saved' && (
                            <a href={`https://wa.me/${digits}?text=${encodeURIComponent(addressText(name, locker))}`} target="_blank" rel="noreferrer"
                                className="mt-5 block text-center bg-[#25D366] hover:bg-[#20bd5a] text-[#06210f] font-bold py-3.5 rounded-xl transition-colors">
                                {t('Guardar mi dirección en WhatsApp')}
                            </a>
                        )}
                        <button onClick={() => { setOpen(false); reloadProfile(); }} className="mt-3 w-full py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5 font-semibold">
                            {t('Listo')}
                        </button>
                    </>
                ) : (
                    <form onSubmit={submit}>
                        <h2 id="wa-title" className="font-display text-2xl font-extrabold tracking-[-0.02em] pr-8">{t('¿A qué WhatsApp te enviamos tu dirección?')}</h2>
                        <p className="mt-3 text-text-muted leading-relaxed">{t('Lo usamos también para contactarte sobre tus paquetes. Puedes cambiarlo cuando quieras en Mi Cuenta.')}</p>

                        <label htmlFor="wa-phone" className="block mt-6 text-sm font-medium text-white/70">{t('Número de WhatsApp')}</label>
                        <div className="mt-1.5 flex rounded-xl border border-white/10 bg-white/[0.04] focus-within:border-primary">
                            <span className="pl-4 pr-2 flex items-center text-white/50 select-none">+507</span>
                            <input id="wa-phone" type="tel" inputMode="tel" autoComplete="tel-national" autoFocus required
                                value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="6123-4567"
                                className="flex-1 min-w-0 bg-transparent py-3.5 pr-4 text-white placeholder:text-white/25 focus:outline-none" />
                        </div>
                        <p className="mt-2 text-xs text-text-faint">{t('¿Número de otro país? Escríbelo con + y el código, por ejemplo +1 305 555 0101.')}</p>
                        {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}

                        <button type="submit" disabled={state === 'saving'}
                            className="mt-6 w-full bg-primary hover:bg-primary-glow text-snow font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 transition-colors">
                            {state === 'saving' ? <Loader2 size={18} className="animate-spin" /> : t('Enviarme mi dirección')}
                        </button>
                        <button type="button" onClick={close} className="mt-2 w-full py-3 rounded-xl text-white/50 hover:text-white text-sm">
                            {t('Ahora no')}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default WhatsAppPrompt;
