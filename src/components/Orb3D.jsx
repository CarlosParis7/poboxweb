import React from 'react';

const Orb3D = () => {
    return (
        <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center animate-float pointer-events-none">
            {/* Core Glow */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-[100px] animate-pulse-slow" />

            {/* Main Sphere Container */}
            <div className="relative w-64 h-64 md:w-96 md:h-96 preserve-3d animate-spin-slow">
                {/* Sphere Surface - CSS Gradient Trickery */}
                <div className="absolute inset-0 rounded-full bg-gradient-radial from-white/10 to-transparent opacity-50 blur-sm" />

                {/* Inner Tech Lines/Grid (Simulated with gradients) */}
                <div className="absolute inset-0 rounded-full overflow-hidden opacity-30 mix-blend-overlay">
                    <div className="w-full h-full bg-[conic-gradient(at_center,_var(--tw-gradient-stops))] from-transparent via-primary to-transparent animate-spin" style={{ animationDuration: '3s' }} />
                </div>

                {/* Hard Edge / Rim Light */}
                <div className="absolute inset-0 rounded-full border border-white/20 shadow-[0_0_50px_rgba(47,123,255,0.3)_inset]" />

                {/* Specular Highlight */}
                <div className="absolute top-[15%] left-[15%] w-1/4 h-1/4 rounded-full bg-radial-gradient from-white/80 to-transparent blur-md filter mix-blend-soft-light" />

                {/* Outer Rings */}
                <div className="absolute -inset-4 md:-inset-10 rounded-full border border-primary/20 opacity-40 animate-pulse" style={{ animationDuration: '3s' }} />
                <div className="absolute -inset-8 md:-inset-20 rounded-full border border-dashed border-primary/10 opacity-30 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
            </div>
        </div>
    );
};

export default Orb3D;
