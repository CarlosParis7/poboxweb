import React from 'react';
import { Box, CheckCircle2, Truck, PackageCheck } from 'lucide-react';

const FloatingBoxes = () => {
    return (
        <div className="relative w-full h-[400px] lg:h-[500px] flex items-center justify-center perspective-1000">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full animate-pulse-slow pointer-events-none" />

            {/* Box 1: Recibido (Bottom Left - Secondary) */}
            <div className="absolute bottom-[10%] left-[5%] md:left-[10%] z-10 animate-float-rotate" style={{ animationDelay: '0s' }}>
                <div className="glass-card p-4 rounded-xl border border-white/10 shadow-lg bg-surface/40 backdrop-blur-md w-32 md:w-40 transform -rotate-6 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(47,123,255,0.2)]">
                    <div className="flex items-center gap-2 mb-2 text-text-muted">
                        <Box size={16} />
                        <span className="text-xs font-medium uppercase tracking-wider">Recibido</span>
                    </div>
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-1/3 bg-primary/50 rounded-full" />
                    </div>
                </div>
            </div>

            {/* Box 2: En Tránsito (Center - Primary/Active) */}
            <div className="absolute top-[20%] z-20 animate-float-rotate" style={{ animationDelay: '2s' }}>
                <div className="glass-card p-6 rounded-2xl border border-primary/50 shadow-[0_0_40px_rgba(47,123,255,0.15)] bg-surface/60 backdrop-blur-xl w-48 md:w-60 transform rotate-0 transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(47,123,255,0.3)] group">
                    <div className="absolute -top-3 -right-3">
                        <div className="relative">
                            <span className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75"></span>
                            <span className="relative inline-flex h-6 w-6 rounded-full bg-primary items-center justify-center border-2 border-surface text-white">
                                <Truck size={12} />
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <div className="p-2 bg-primary/20 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <PackageCheck size={24} />
                            </div>
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">
                                ACTIVE
                            </span>
                        </div>

                        <div>
                            <h3 className="text-white font-bold text-lg leading-tight">En Tránsito</h3>
                            <p className="text-xs text-text-muted mt-1">Llegada est: Mañana</p>
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-text-muted uppercase font-semibold">
                                <span>MIA</span>
                                <span>MEX</span>
                            </div>
                            <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden border border-white/5">
                                <div className="h-full w-[70%] bg-gradient-to-r from-primary to-primary-glow relative overflow-hidden">
                                    <div className="absolute inset-0 bg-white/20 animate-[shimmer_1.5s_infinite] -skew-x-12" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Box 3: Listo (Top Right - Sccondary) */}
            <div className="absolute top-[10%] right-[10%] md:right-[15%] z-0 animate-float-rotate" style={{ animationDelay: '4s' }}>
                <div className="glass-card p-4 rounded-xl border border-white/10 shadow-lg bg-surface/30 backdrop-blur-sm w-28 md:w-36 transform rotate-12 opacity-80 transition-all hover:opacity-100 hover:scale-105">
                    <div className="flex flex-col items-center text-center gap-2">
                        <div className="p-2 bg-white/5 rounded-full text-text-muted">
                            <CheckCircle2 size={18} />
                        </div>
                        <span className="text-xs font-medium text-text-muted">Entregado</span>
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Connection Lines (SVG) */}
                <svg className="absolute inset-0 w-full h-full opacity-20" style={{ filter: 'drop-shadow(0 0 2px #2f7bff)' }}>
                    <path d="M100,350 Q200,250 250,250 T400,150" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-primary animate-pulse" />
                </svg>
            </div>
        </div>
    );
};

export default FloatingBoxes;
