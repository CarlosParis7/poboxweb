import React from 'react';
import { Plane, MapPin, Package, CheckCircle2, ArrowRight } from 'lucide-react';

const LogisticsRoute = () => {
    return (
        <div className="relative w-full h-[300px] flex items-center justify-center">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />

            <div className="relative w-full max-w-lg p-6">
                {/* SVG Connecting Line */}
                <div className="absolute top-1/2 left-0 w-full h-1 -translate-y-1/2 z-0 px-12">
                    {/* Base Line */}
                    <div className="w-full h-full bg-surface border-y border-white/5 rounded-full" />

                    {/* Active Gradient Line */}
                    <div className="absolute top-0 left-12 right-12 bottom-0 h-full rounded-full overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-70 animate-progress-line" />
                    </div>
                </div>

                {/* Nodes Container */}
                <div className="relative z-10 flex justify-between items-center w-full">

                    {/* Start Node: USA */}
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center shadow-lg relative group">
                            <Plane size={20} className="text-text-muted group-hover:text-white transition-colors" />
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-surface" />
                        </div>
                        <span className="text-sm font-bold text-white tracking-wide">USA</span>
                    </div>

                    {/* Intermediate 1: Recibido */}
                    <div className="flex flex-col items-center gap-2 mt-8">
                        <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(47,123,255,0.5)]" />
                        <span className="text-[10px] text-text-muted uppercase tracking-wider font-medium">Recibido</span>
                    </div>

                    {/* Intermediate 2: En Tránsito (Active) */}
                    <div className="flex flex-col items-center gap-2 -mt-8 relative">
                        {/* Pulse Effect */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary/30 rounded-full animate-ping" />

                        <div className="w-5 h-5 rounded-full bg-primary border-2 border-white/20 flex items-center justify-center shadow-[0_0_20px_rgba(47,123,255,0.8)] z-10 animate-node-pulse">
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        </div>
                        <span className="text-xs text-primary font-bold uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded border border-primary/20 backdrop-blur-sm">
                            En Tránsito
                        </span>
                    </div>

                    {/* Intermediate 3: Listo */}
                    <div className="flex flex-col items-center gap-2 mt-8">
                        <div className="w-3 h-3 rounded-full bg-surface border border-white/20" />
                        <span className="text-[10px] text-text-muted uppercase tracking-wider font-medium opacity-60">Listo</span>
                    </div>

                    {/* End Node: Panamá */}
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center shadow-lg group">
                            <MapPin size={20} className="text-text-muted group-hover:text-primary transition-colors" />
                        </div>
                        <span className="text-sm font-bold text-white tracking-wide">Panamá</span>
                    </div>
                </div>

                {/* Floating Info Tag (Optional decoration near active node) */}
                <div className="absolute top-[30%] left-[45%] bg-surface/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg shadow-xl animate-float pointer-events-none hidden md:block">
                    <div className="flex items-center gap-2">
                        <Package size={12} className="text-primary" />
                        <span className="text-[10px] text-text-muted">Paquete #849201</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LogisticsRoute;
