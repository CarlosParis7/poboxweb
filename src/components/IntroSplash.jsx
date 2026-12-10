import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import LogoIntro from './LogoIntro';

// Pantalla de entrada con la animación del logo. Se va sola a los ~3 s; clic o tecla la saltan.
// Quien la monta decide cuándo (ver LandingPage y ProtectedRoute); al terminar llama onDone.
const IntroSplash = ({ onDone }) => {
    const reduced = useReducedMotion();
    const [open, setOpen] = useState(!reduced);

    useEffect(() => {
        if (!open) return;
        const close = () => setOpen(false);
        const t = setTimeout(close, 2900);
        window.addEventListener('keydown', close);
        return () => { clearTimeout(t); window.removeEventListener('keydown', close); };
    }, [open]);

    useEffect(() => { if (reduced) onDone(); }, [reduced, onDone]);

    return (
        <AnimatePresence onExitComplete={onDone}>
            {open && (
                <motion.div
                    key="intro"
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-[100] grid place-items-center bg-background text-white cursor-pointer"
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    <LogoIntro stacked />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default IntroSplash;
