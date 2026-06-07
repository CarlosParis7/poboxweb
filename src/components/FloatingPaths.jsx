import { motion } from 'framer-motion';

/**
 * Animated SVG flowing paths — Hero background texture layer.
 * Adapted from background-paths component. Tuned to BoxExpress palette:
 * white strokes at very low opacity over the dark nebula background.
 */
export function FloatingPaths({ position = 1 }) {
    const paths = Array.from({ length: 28 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
            380 - i * 5 * position
        } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
            152 - i * 5 * position
        } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
            684 - i * 5 * position
        } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
        width: 0.4 + i * 0.02,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <svg
                className="w-full h-full"
                viewBox="0 0 696 316"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
            >
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="white"
                        strokeWidth={path.width}
                        strokeOpacity={0.04 + path.id * 0.008}
                        initial={{ pathLength: 0.2, opacity: 0 }}
                        animate={{
                            pathLength: 1,
                            opacity: [0.2, 0.5, 0.2],
                            pathOffset: [0, 1, 0],
                        }}
                        transition={{
                            duration: 22 + (path.id % 7) * 3,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: path.id * 0.15,
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}
