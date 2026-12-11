import { Moon, Sun, Monitor } from 'lucide-react';
import { usePrefs } from '../i18n/prefs';

// Idioma y tema para quien no ha entrado (en Mi Cuenta están con más detalle). El tema rota oscuro → claro → automático.
const NEXT = { dark: 'light', light: 'auto', auto: 'dark' };
const ICON = { dark: Moon, light: Sun, auto: Monitor };
const NAME = { dark: 'Oscuro', light: 'Claro', auto: 'Automático' };

const PrefsToggle = ({ className = '' }) => {
    const { t, lang, setLang, theme, setTheme } = usePrefs();
    const Icon = ICON[theme] || Moon;
    const btn = 'h-9 min-w-9 px-2 rounded-lg grid place-items-center text-text-muted hover:text-white hover:bg-white/5 transition-colors';
    return (
        <div className={`flex items-center gap-1 ${className}`}>
            <button type="button" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className={`${btn} text-xs font-bold tracking-wide`}
                lang={lang === 'es' ? 'en' : 'es'} aria-label={lang === 'es' ? 'View in English' : 'Ver en español'}>
                {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button type="button" onClick={() => setTheme(NEXT[theme] || 'light')} className={btn}
                aria-label={t('Tema: {x}. Cambiar', { x: t(NAME[theme] || 'Oscuro') })} title={t(NAME[theme] || 'Oscuro')}>
                <Icon size={17} />
            </button>
        </div>
    );
};

export default PrefsToggle;
