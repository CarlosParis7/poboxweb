import React from 'react';
import { Search, Bell, Plus } from 'lucide-react';

const Topbar = () => {
    return (
        <header className="h-20 bg-[#0B1220]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-8 sticky top-0 z-20">
            {/* Search */}
            <div className="flex-1 max-w-md">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar paquetes, clientes o facturas..."
                        className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
                <button className="relative w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="h-8 w-[1px] bg-white/10 mx-2" />

                <button className="flex items-center gap-2 bg-primary hover:bg-primary-glow text-white px-4 py-2 rounded-full text-sm font-bold shadow-[0_0_15px_rgba(47,123,255,0.3)] transition-all">
                    <Plus size={18} />
                    <span>Nuevo</span>
                </button>
            </div>
        </header>
    );
};

export default Topbar;
