import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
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
    boxShadow: 'inset 0 0 0 1px rgba(70,40,10,.18)',
    backfaceVisibility: 'hidden',
    ...extra,
});

// Cinta azul con el nombre repetido.
const Tape = ({ style, text = false }) => (
    <div className="absolute overflow-hidden flex items-center justify-center bg-gradient-to-r from-[#1270E0] via-[#177EF9] to-[#1270E0]" style={style}>
        {text && (
            <span className="font-brand font-extrabold text-snow whitespace-nowrap tracking-[0.25em] -rotate-90" style={{ fontSize: '0.7em' }}>
                URBAN BOX&nbsp;&nbsp;URBAN BOX
            </span>
        )}
    </div>
);

// Etiqueta de envío pegada al frente.
const Label = () => (
    <div className="absolute bg-[#F4F7FB] text-[#0B223D] rounded-[0.35em] shadow-[0_0.2em_0.5em_rgba(0,0,0,.25)] flex flex-col"
        style={{ left: '1.1em', bottom: '1.1em', width: '7.6em', height: '5.2em', padding: '0.45em 0.55em', transform: 'rotate(-3deg)' }}>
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

            <div className={still ? '' : 'flying-bob'} style={{ transformStyle: 'preserve-3d' }}>
                <motion.div style={{ rotateY: tiltY, rotateX: tiltX, transformStyle: 'preserve-3d' }}>
                    <div style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-20deg) rotateY(-34deg) rotateZ(4deg)', width: `${W}em`, height: `${H}em`, position: 'relative' }}>
                        {/* Frente con la etiqueta */}
                        <div style={face(W, H, `translateZ(${half(D)})`, 'linear-gradient(180deg,#D7A86E,#C38F55)')}>
                            <Tape style={{ left: `${W / 2 - 1.4}em`, top: 0, width: '2.8em', height: '2.6em' }} />
                            <Label />
                        </div>
                        {/* Atrás */}
                        <div style={face(W, H, `rotateY(180deg) translateZ(${half(D)})`, '#B9844C')} />
                        {/* Lado derecho, en sombra */}
                        <div style={face(D, H, `rotateY(90deg) translateZ(${half(W)})`, 'linear-gradient(180deg,#B98449,#A0703D)')}>
                            <span className="absolute font-brand font-extrabold text-[#5a3a17]/35" style={{ left: '1em', top: '1em', fontSize: '0.8em', letterSpacing: '0.12em' }}>{t('FRÁGIL')} ↑↑</span>
                        </div>
                        {/* Lado izquierdo */}
                        <div style={face(D, H, `rotateY(-90deg) translateZ(${half(W)})`, '#C18D53')} />
                        {/* Tapa: costura de las solapas y la cinta encima */}
                        <div style={face(W, D, `rotateX(90deg) translateZ(${half(H)})`, 'linear-gradient(135deg,#E8BE86,#D4A367)')}>
                            <Tape text style={{ left: `${W / 2 - 1.4}em`, top: 0, width: '2.8em', height: '100%' }} />
                        </div>
                        {/* Base */}
                        <div style={face(W, D, `rotateX(-90deg) translateZ(${half(H)})`, '#8F6233')} />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default FlyingBox;
