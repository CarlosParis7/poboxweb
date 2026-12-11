import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Logo from '../components/Logo';
import { setOffersByToken } from '../data/supabaseData';
import { useT } from '../i18n/prefs';

// /baja?t=TOKEN, desde el pie de cada correo de ofertas. Pide confirmar con un botón:
// los antivirus de correo abren los enlaces y no deben dar de baja a nadie por su cuenta.
const Unsubscribe = () => {
    const token = useSearchParams()[0].get('t') || '';
    const t = useT();
    const [state, setState] = useState('ask'); // ask | busy | off | on | error
    const change = async (on) => {
        setState('busy');
        try { await setOffersByToken(token, on); setState(on ? 'on' : 'off'); } catch { setState('error'); }
    };
    const copy = {
        ask: ['¿Dejar de recibir ofertas?', 'Seguirás recibiendo los avisos de tus paquetes y facturas. Solo dejamos de enviarte promociones.'],
        busy: ['Un momento…', ''],
        off: ['Listo, no te enviaremos más ofertas', 'Los avisos de tus paquetes siguen llegando igual. Puedes volver a activarlas cuando quieras en Mi Cuenta.'],
        on: ['Volviste a la lista', 'Te avisaremos cuando tengamos ofertas de envío.'],
        error: ['Este enlace no funcionó', 'Puede que esté incompleto. Entra a tu cuenta y apaga las ofertas desde Mi Cuenta.'],
    }[state].map(s => s && t(s));

    return (
        <div className="min-h-screen bg-background text-text-main">
            <div className="max-w-xl mx-auto px-6 py-10">
                <Link to="/"><Logo /></Link>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mt-16">{copy[0]}</h1>
                <p className="mt-4 text-text-muted leading-relaxed">{copy[1]}</p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    {state === 'ask' && (
                        <button onClick={() => change(false)} className="bg-primary hover:bg-primary-glow text-snow font-bold px-6 py-3.5 rounded-xl">{t('Sí, darme de baja')}</button>
                    )}
                    {state === 'busy' && <Loader2 className="animate-spin text-primary" />}
                    {state === 'off' && (
                        <button onClick={() => change(true)} className="px-6 py-3.5 rounded-xl border border-white/15 font-semibold hover:bg-white/5">{t('Me equivoqué, quiero seguir recibiéndolas')}</button>
                    )}
                    {state !== 'busy' && <Link to="/login" className="px-6 py-3.5 rounded-xl text-white/70 hover:text-white text-center">{t('Ir a mi cuenta')}</Link>}
                </div>
            </div>
        </div>
    );
};

export default Unsubscribe;
