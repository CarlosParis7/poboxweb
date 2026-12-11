import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion, useAnimate } from 'framer-motion';
import { Plane } from 'lucide-react';
import { LogoMark } from './Logo';
import { useT } from '../i18n/prefs';

// La caja de Urban Box en 3D, hecha con CSS (sin librerías): flota, se balancea
// y se inclina siguiendo el mouse. Las medidas están en `em`: cambia el font-size para escalarla.
const W = 14, H = 11, D = 13; // ancho, alto y fondo de la caja (em)

const kraft = 'repeating-linear-gradient(97deg, rgba(90,55,20,.05) 0 2px, transparent 2px 7px)';
const face = (w, h, transform, background, extra = {}) => ({
    position: 'absolute', left: '50%', top: '50%',
    width: `${w}em`, height: `${h}em`, marginLeft: `${-w / 2}em`, marginTop: `${-h / 2}em`,
    transform, background: `${kraft}, ${background}`,
    boxShadow: 'inset 0 0 0 1px rgba(70,40,10,.18), inset 0 -2.5em 3em -1.5em rgba(60,30,5,.28)',
    backfaceVisibility: 'hidden',
    ...extra,
});

// Cinta azul con el nombre repetido.
const Tape = ({ style, text = false }) => (
    <div className="absolute overflow-hidden flex items-center justify-center bg-gradient-to-r from-[#1270E0] via-[#2088FF] to-[#1270E0] shadow-[0_0_0_1px_rgba(0,40,110,.25)]" style={style}>
        {text && (
            <span className="font-brand font-extrabold text-snow whitespace-nowrap tracking-[0.3em]" style={{ fontSize: '0.75em', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                URBAN BOX · URBAN BOX · URBAN BOX
            </span>
        )}
    </div>
);

// Tinta navy impresa sobre el cartón, como una caja hecha a medida.
const ink = { color: 'rgba(11,34,61,.82)', mixBlendMode: 'multiply' };

// Marca impresa en el frente.
const Print = () => (
    <div className="absolute flex items-center" style={{ left: '1.2em', top: '2.95em', gap: '0.55em', ...ink }}>
        <LogoMark className="h-[2.6em] w-auto" />
        <div className="flex flex-col leading-none">
            <span className="font-brand font-extrabold" style={{ fontSize: '1.15em', letterSpacing: '-0.01em' }}>URBAN BOX</span>
            <span className="font-brand font-semibold" style={{ fontSize: '0.42em', letterSpacing: '0.28em', marginTop: '0.6em' }}>DEL MUNDO A PANAMÁ</span>
        </div>
    </div>
);

// Ruta impresa en el costado: Miami → Panamá, y los íconos de manejo.
const Route = ({ fragile }) => (
    <div className="absolute inset-0 flex flex-col font-brand font-extrabold" style={{ padding: '1.3em 1.2em', ...ink }}>
        <div className="flex items-center" style={{ gap: '0.5em', fontSize: '0.95em' }}>
            <span>MIA</span>
            <span className="flex-1 border-t-[0.12em] border-dashed border-current opacity-70" />
            <Plane className="h-[1em] w-[1em] rotate-45" strokeWidth={2.5} />
            <span className="flex-1 border-t-[0.12em] border-dashed border-current opacity-70" />
            <span>PTY</span>
        </div>
        <span className="font-semibold opacity-70" style={{ fontSize: '0.4em', letterSpacing: '0.3em', marginTop: '0.9em' }}>MIAMI, FL · PANAMÁ</span>
        <div className="mt-auto flex items-end justify-between">
            <span style={{ fontSize: '0.7em', letterSpacing: '0.14em', opacity: 0.6 }}>{fragile}</span>
            <span className="flex" style={{ gap: '0.35em' }}>
                {['↑↑', '☂', '🍷︎'].map(i => (
                    <span key={i} className="grid place-items-center border-[0.1em] border-current rounded-[0.2em] opacity-60" style={{ width: '1.7em', height: '1.7em', fontSize: '0.7em' }}>{i}</span>
                ))}
            </span>
        </div>
    </div>
);

// Etiqueta de envío pegada al frente.
const Label = () => (
    <div className="absolute bg-[#F4F7FB] text-[#0B223D] rounded-[0.35em] shadow-[0_0.2em_0.5em_rgba(0,0,0,.25)] flex flex-col"
        style={{ right: '1em', bottom: '0.75em', width: '6.6em', height: '4.3em', padding: '0.45em 0.55em', transform: 'rotate(-2deg)' }}>
        <div className="flex items-center justify-between">
            <LogoMark className="h-[1.1em] w-auto text-[#0B223D]" />
            <span className="font-brand font-extrabold" style={{ fontSize: '0.62em' }}>MIA → PTY</span>
        </div>
        <span className="font-bold mt-[0.35em]" style={{ fontSize: '0.4em', letterSpacing: '0.15em', opacity: 0.55 }}>SHIP TO</span>
        <span className="font-bold leading-tight" style={{ fontSize: '0.55em' }}>BOXU ····</span>
        <div className="mt-auto h-[1.2em]" style={{ background: 'repeating-linear-gradient(90deg,#0B223D 0 2px,transparent 2px 4px,#0B223D 4px 5px,transparent 5px 8px)' }} />
    </div>
);

const FlyingBox = ({ className = '' }) => {
    const t = useT();
    const still = useReducedMotion();
    const mx = useMotionValue(0), my = useMotionValue(0);
    const tiltY = useSpring(mx, { stiffness: 60, damping: 14 });
    const tiltX = useSpring(my, { stiffness: 60, damping: 14 });

    useEffect(() => {
        if (still) return;
        const move = (e) => {
            mx.set((e.clientX / window.innerWidth - 0.5) * 16);
            my.set((e.clientY / window.innerHeight - 0.5) * -9);
        };
        window.addEventListener('pointermove', move, { passive: true });
        return () => window.removeEventListener('pointermove', move);
    }, [still, mx, my]);

    // Al hacer click: se agacha, salta dando una vuelta completa y aterriza con rebote.
    const [scope, animate] = useAnimate();
    const busy = useRef(false);
    const [hops, setHops] = useState(0);
    const hop = async () => {
        if (still || busy.current) return;
        busy.current = true;
        setHops(n => n + 1);
        await animate(scope.current, {
            y: ['0em', '0.5em', '-6em', '0em', '0em'],
            scaleY: [1, 0.88, 1.06, 0.86, 1],
            scaleX: [1, 1.07, 0.96, 1.1, 1],
            rotateY: [0, 0, 200, 360, 360],
        }, { duration: 1.15, times: [0, 0.16, 0.52, 0.8, 1], ease: 'easeInOut' });
        busy.current = false;
    };

    const half = (n) => `${n / 2}em`;

    return (
        <div className={`relative grid place-items-center ${className}`} style={{ perspective: '120em' }} aria-hidden="true">
            {/* Estelas: el paquete va volando */}
            {!still && [0, 1, 2, 3].map(i => (
                <span key={i} className="flying-streak absolute h-[0.18em] rounded-full bg-gradient-to-l from-primary/70 to-transparent"
                    style={{ width: `${7 + (i % 2) * 4}em`, top: `${44 + i * 7}%`, right: '62%', animationDelay: `${i * 0.35}s` }} />
            ))}

            {/* Sombra en el piso, se achica cuando la caja sube */}
            <div className={`absolute rounded-[50%] bg-primary/30 blur-2xl ${still ? '' : 'flying-shadow'}`} style={{ width: '15em', height: '2.2em', top: 'calc(50% + 9em)' }} />

            {/* Onda en el piso cuando aterriza */}
            {hops > 0 && (
                <motion.span key={hops} className="absolute rounded-[50%] border-2 border-primary/70"
                    style={{ width: '14em', height: '2.6em', top: 'calc(50% + 8.6em)' }}
                    initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: [0.4, 0.4, 1.9], opacity: [0, 0.9, 0] }}
                    transition={{ duration: 1.7, times: [0, 0.54, 1], ease: 'easeOut' }} />
            )}

            <div className={still ? '' : 'flying-bob'} style={{ transformStyle: 'preserve-3d' }}>
                <motion.div ref={scope} onClick={hop} className={still ? '' : 'pointer-events-auto cursor-pointer'} style={{ transformStyle: 'preserve-3d' }}>
                <motion.div style={{ rotateY: tiltY, rotateX: tiltX, transformStyle: 'preserve-3d' }}>
                    <div style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-20deg) rotateY(-34deg) rotateZ(4deg)', width: `${W}em`, height: `${H}em`, position: 'relative' }}>
                        {/* Frente con la etiqueta */}
                        <div style={face(W, H, `translateZ(${half(D)})`, 'linear-gradient(180deg,#D7A86E,#C38F55)')}>
                            <Tape style={{ left: `${W / 2 - 1.5}em`, top: 0, width: '3em', height: '2.6em' }} />
                            <Print />
                            <Label />
                        </div>
                        {/* Atrás */}
                        <div style={face(W, H, `rotateY(180deg) translateZ(${half(D)})`, '#B9844C')}>
                            <Tape style={{ left: `${W / 2 - 1.5}em`, top: 0, width: '3em', height: '2.6em' }} />
                            <Print />
                        </div>
                        {/* Lado derecho, en sombra */}
                        <div style={face(D, H, `rotateY(90deg) translateZ(${half(W)})`, 'linear-gradient(180deg,#B98449,#A0703D)')}>
                            <Route fragile={t('FRÁGIL')} />
                        </div>
                        {/* Lado izquierdo */}
                        <div style={face(D, H, `rotateY(-90deg) translateZ(${half(W)})`, '#C18D53')}>
                            <Route fragile={t('FRÁGIL')} />
                        </div>
                        {/* Tapa: costura de las solapas y la cinta encima */}
                        <div style={face(W, D, `rotateX(90deg) translateZ(${half(H)})`, 'linear-gradient(135deg,#ECC48E,#D4A367)', { boxShadow: 'inset 0 0 0 1px rgba(255,240,210,.45)' })}>
                            {/* Costura entre las dos solapas */}
                            <div className="absolute top-0 bottom-0 left-1/2 w-[0.12em] bg-[rgba(90,55,20,.35)]" />
                            <Tape text style={{ left: `${W / 2 - 1.5}em`, top: 0, width: '3em', height: '100%' }} />
                        </div>
                        {/* Base */}
                        <div style={face(W, D, `rotateX(-90deg) translateZ(${half(H)})`, '#8F6233')} />
                    </div>
                </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default FlyingBox;
