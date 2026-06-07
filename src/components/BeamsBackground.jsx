import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function createBeam(width, height) {
    const angle = -35 + Math.random() * 10;
    return {
        x: Math.random() * width * 1.5 - width * 0.25,
        y: Math.random() * height * 1.5 - height * 0.25,
        width: 30 + Math.random() * 60,
        length: height * 2.5,
        angle,
        speed: 0.6 + Math.random() * 1.2,
        opacity: 0.10 + Math.random() * 0.13,
        // BoxExpress palette: 210–230 = electric blue range
        hue: 210 + Math.random() * 25,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
    };
}

export function BeamsBackground({ className = '' }) {
    const canvasRef = useRef(null);
    const beamsRef = useRef([]);
    const rafRef = useRef(null);
    const BEAM_COUNT = 28;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.scale(dpr, dpr);
            beamsRef.current = Array.from({ length: BEAM_COUNT }, () =>
                createBeam(window.innerWidth, window.innerHeight)
            );
        };

        resize();
        window.addEventListener('resize', resize);

        function resetBeam(beam, index) {
            const col = index % 3;
            const spacing = window.innerWidth / 3;
            beam.y = window.innerHeight + 100;
            beam.x = col * spacing + spacing / 2 + (Math.random() - 0.5) * spacing * 0.5;
            beam.width = 80 + Math.random() * 90;
            beam.speed = 0.4 + Math.random() * 0.5;
            beam.hue = 210 + (index * 25) / BEAM_COUNT;
            beam.opacity = 0.08 + Math.random() * 0.10;
            return beam;
        }

        function drawBeam(beam) {
            ctx.save();
            ctx.translate(beam.x, beam.y);
            ctx.rotate((beam.angle * Math.PI) / 180);

            const pulsing = beam.opacity * (0.8 + Math.sin(beam.pulse) * 0.2);
            const grad = ctx.createLinearGradient(0, 0, 0, beam.length);
            grad.addColorStop(0,   `hsla(${beam.hue}, 90%, 62%, 0)`);
            grad.addColorStop(0.1, `hsla(${beam.hue}, 90%, 62%, ${pulsing * 0.5})`);
            grad.addColorStop(0.4, `hsla(${beam.hue}, 90%, 62%, ${pulsing})`);
            grad.addColorStop(0.6, `hsla(${beam.hue}, 90%, 62%, ${pulsing})`);
            grad.addColorStop(0.9, `hsla(${beam.hue}, 90%, 62%, ${pulsing * 0.5})`);
            grad.addColorStop(1,   `hsla(${beam.hue}, 90%, 62%, 0)`);

            ctx.fillStyle = grad;
            ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
            ctx.restore();
        }

        function animate() {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.filter = 'blur(32px)';

            beamsRef.current.forEach((beam, i) => {
                beam.y -= beam.speed;
                beam.pulse += beam.pulseSpeed;
                if (beam.y + beam.length < -100) resetBeam(beam, i);
                drawBeam(beam);
            });

            rafRef.current = requestAnimationFrame(animate);
        }

        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <div className={`fixed inset-0 overflow-hidden bg-background ${className}`} style={{ zIndex: 0 }} aria-hidden="true">
            <canvas ref={canvasRef} className="absolute inset-0" style={{ filter: 'blur(12px)' }} />
            {/* Breathing vignette — keeps center dark for readability */}
            <motion.div
                className="absolute inset-0"
                animate={{ opacity: [0.6, 0.75, 0.6] }}
                transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
                style={{
                    background: 'radial-gradient(ellipse at 50% 50%, transparent 20%, rgba(7,8,13,0.82) 70%)',
                }}
            />
        </div>
    );
}
