import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Shield, Globe, ArrowRight } from 'lucide-react';

const PortalCard = ({ title, desc, to, icon: Icon, bgGradient }) => (
    <Link
        to={to}
        className={`group relative overflow-hidden rounded-3xl p-6 md:p-8 border border-white/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.98] ${bgGradient}`}
    >
        <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-700">
            <Icon size={80} className="text-white md:w-[120px] md:h-[120px]" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-between space-y-6 md:space-y-8">
            <div>
                <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 bg-white/10 backdrop-blur-sm shadow-inner border border-white/20`}>
                    <Icon size={24} className="text-white md:w-8 md:h-8" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3 tracking-tight">{title}</h3>
                <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-sm">{desc}</p>
            </div>

            <div className="flex items-center text-white font-semibold group-hover:translate-x-2 transition-transform duration-300 text-sm md:text-base">
                Acceder al Portal <ArrowRight size={18} className="ml-2 md:w-5 md:h-5" />
            </div>
        </div>
    </Link>
);

const ByteLabsControlPanel = () => {
    return (
        <div className="min-h-screen bg-slate-950 font-sans selection:bg-blue-500 selection:text-white flex items-center justify-center p-4 md:p-6">
            <div className="w-full max-w-6xl space-y-8 md:space-y-12">

                {/* Header */}
                <div className="text-center space-y-3 md:space-y-4 pt-4 md:pt-0">
                    <h1 className="text-3xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
                        Byte Labs Control
                    </h1>
                    <p className="text-slate-400 text-base md:text-xl font-light px-4">Selecciona el entorno de demostración</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                    <PortalCard
                        title="Portal Empresa"
                        desc="Panel administrativo para gestión logística, control de paquetes, clientes y facturación."
                        to="/app/dashboard"
                        icon={Shield}
                        bgGradient="bg-gradient-to-br from-slate-900 to-slate-800 hover:from-blue-900/40 hover:to-slate-900"
                    />

                    <PortalCard
                        title="Portal Cliente"
                        desc="Vista del usuario final para rastreo de paquetes y gestión de perfil."
                        to="/client/dashboard"
                        icon={Globe}
                        bgGradient="bg-gradient-to-br from-slate-900 to-slate-800 hover:from-emerald-900/40 hover:to-slate-900"
                    />
                </div>

                <div className="text-center pt-4 md:pt-8 pb-4 safe-area-bottom">
                    <Link to="/" className="text-slate-500 hover:text-white text-xs md:text-sm transition-colors py-2 px-4">
                        ← Volver al sitio principal
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ByteLabsControlPanel;
