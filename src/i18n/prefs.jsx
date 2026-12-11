import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import EN from './en';

// Idioma y tema del visitante, guardados en este navegador.
// Textos: t('Texto en español', { var }) devuelve la traducción de en.js (o el español si falta).
// Tema: oscuro | claro | auto (el del teléfono). El panel del admin (/app) queda siempre oscuro y en español.
const Ctx = createContext(null);
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* modo privado */ } };
const fill = (s, vars) => vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : s;
const lightQuery = () => window.matchMedia?.('(prefers-color-scheme: light)');

export function PrefsProvider({ children }) {
    // Español por defecto aunque el navegador esté en inglés: así Google indexa la web en español.
    const [lang, setLang] = useState(() => read('lang') || 'es');
    const [theme, setTheme] = useState(() => read('theme') || 'dark');
    const [systemLight, setSystemLight] = useState(() => !!lightQuery()?.matches);
    const { pathname } = useLocation();
    const admin = pathname.startsWith('/app');

    useEffect(() => {
        const q = lightQuery();
        const on = (e) => setSystemLight(e.matches);
        q?.addEventListener('change', on);
        return () => q?.removeEventListener('change', on);
    }, []);

    const light = !admin && (theme === 'light' || (theme === 'auto' && systemLight));
    useEffect(() => {
        document.documentElement.classList.toggle('light', light);
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#F4F7FB' : '#050C17');
    }, [light]);

    const shown = admin ? 'es' : lang;
    useEffect(() => { document.documentElement.lang = shown; }, [shown]);

    const value = useMemo(() => ({
        lang: shown,
        theme,
        locale: shown === 'en' ? 'en-US' : 'es-PA',
        setLang: (l) => { save('lang', l); setLang(l); },
        setTheme: (t) => { save('theme', t); setTheme(t); },
        t: (s, vars) => fill(shown === 'en' ? (EN[s] ?? s) : s, vars),
    }), [shown, theme]);

    return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const usePrefs = () => useContext(Ctx);
export const useT = () => useContext(Ctx).t;
