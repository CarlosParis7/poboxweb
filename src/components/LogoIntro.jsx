import { motion, useReducedMotion } from 'framer-motion';
import Logo from './Logo';

// Animación de marca: la caja se dibuja, la flecha sale disparada de la caja y aterriza
// en su lugar (el paquete que sale a Panamá), y luego entra el nombre.
// Para repetirla, cambia la `key` del componente.
const ease = [0.22, 1, 0.36, 1];
const BODY = '7,184 7,437 234,559 461,437 461,184 315,257 315,415 234,458 153,415 153,257';
const ARROW = '264,7 471,101 368,212 363,144 165,230 7,155 290,46';
const WORD = 'URBAN BOX';

const LogoIntro = ({ stacked = false, tagline = true, className = '' }) => {
    if (useReducedMotion()) return <Logo size="lg" tagline={tagline} className={className} />;

    return (
        <span className={`inline-flex ${stacked ? 'flex-col items-center gap-6' : 'items-center gap-5'} ${className}`} role="img" aria-label="Urban Box">
            <svg viewBox="-20 -20 518 606" className={stacked ? 'h-32 md:h-40 w-auto' : 'h-16 md:h-20 w-auto'} aria-hidden="true" overflow="visible">
                {/* Cuerpo: primero el trazo, luego el relleno; se hunde un poco cuando sale la flecha */}
                <motion.g
                    style={{ originX: '50%', originY: '100%' }}
                    initial={{ scaleY: 1 }}
                    animate={{ scaleY: [1, 1, 0.93, 1] }}
                    transition={{ duration: 1.45, times: [0, 0.68, 0.8, 1], ease: 'easeOut' }}
                >
                    <motion.polygon
                        points={BODY}
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="12"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, fillOpacity: 0 }}
                        animate={{ pathLength: 1, fillOpacity: 1 }}
                        transition={{ pathLength: { duration: 0.9, ease: 'easeInOut' }, fillOpacity: { duration: 0.35, delay: 0.75 } }}
                    />
                </motion.g>
                {/* Flecha: sale desde dentro de la caja y aterriza con un pequeño rebote */}
                <motion.polygon
                    points={ARROW}
                    fill="#177EF9"
                    style={{ originX: '30%', originY: '70%' }}
                    initial={{ x: -110, y: 120, scale: 0.4, rotate: -8, opacity: 0 }}
                    animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ delay: 0.95, type: 'spring', stiffness: 240, damping: 16, opacity: { delay: 0.95, duration: 0.15 } }}
                />
            </svg>

            <span className={`flex flex-col leading-none ${stacked ? 'items-center' : ''}`}>
                <span className={`font-brand font-extrabold tracking-[-0.01em] whitespace-nowrap flex ${stacked ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'}`}>
                    {[...WORD].map((ch, i) => (
                        <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                            <motion.span
                                className="inline-block"
                                initial={{ y: '110%' }}
                                animate={{ y: 0 }}
                                transition={{ delay: 1.25 + i * 0.035, duration: 0.55, ease }}
                            >
                                {ch === ' ' ? ' ' : ch}
                            </motion.span>
                        </span>
                    ))}
                </span>
                {tagline && (
                    <motion.span
                        className={`font-brand font-semibold whitespace-nowrap opacity-70 ${stacked ? 'text-xs md:text-sm mt-3' : 'text-[0.62rem] md:text-xs mt-2'}`}
                        initial={{ opacity: 0, letterSpacing: '0.6em' }}
                        animate={{ opacity: 0.7, letterSpacing: '0.28em' }}
                        transition={{ delay: 1.75, duration: 0.8, ease }}
                    >
                        DEL MUNDO A PANAMÁ
                    </motion.span>
                )}
            </span>
        </span>
    );
};

export default LogoIntro;
