import { useEffect, useState } from 'react';
import { Smartphone } from 'lucide-react';
import { useT } from '../i18n/prefs';

const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent);

// "Instalar app": Android/Chrome usa el aviso nativo; en iPhone no existe, así que explicamos el paso.
const InstallApp = () => {
    const [prompt, setPrompt] = useState(null);
    const [hint, setHint] = useState(false);
    const t = useT();

    useEffect(() => {
        const keep = (e) => { e.preventDefault(); setPrompt(e); };
        window.addEventListener('beforeinstallprompt', keep);
        return () => window.removeEventListener('beforeinstallprompt', keep);
    }, []);

    if (standalone() || (!prompt && !isIOS())) return null;

    const install = async () => {
        if (!prompt) return setHint(h => !h);
        prompt.prompt();
        await prompt.userChoice;
        setPrompt(null);
    };

    return (
        <div>
            <button onClick={install} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-text-muted hover:text-white hover:bg-white/5 transition-colors">
                <Smartphone size={18} /> {t('Instalar app')}
            </button>
            {hint && (
                <p className="px-4 pb-2 text-xs text-text-muted leading-relaxed">
                    {t('En Safari toca')} <b className="text-white">{t('Compartir')}</b> {t('y luego')} <b className="text-white">{t('Agregar a pantalla de inicio')}</b>.
                </p>
            )}
        </div>
    );
};

export default InstallApp;
