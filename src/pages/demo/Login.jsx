import React from 'react';
import { Link } from 'react-router-dom';
import { User, Building2, ArrowRight } from 'lucide-react';

const Login = () => {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center">
                <div className="text-white space-y-6">
                    <h1 className="text-4xl font-bold">Bienvenido a la Demo</h1>
                    <p className="text-slate-400 text-lg">
                        Explora la plataforma logística líder. Selecciona tu perfil para comenzar la experiencia interactiva.
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-4">
                    <h2 className="text-xl font-bold text-white mb-6 text-center">Selecciona Perfil</h2>

                    <Link to="/demo/cliente" className="block p-4 border border-slate-700 rounded-xl hover:border-blue-500 hover:bg-slate-800 transition-all group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <User size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">Cliente</h3>
                                    <p className="text-sm text-slate-400">Para usuarios personales</p>
                                </div>
                            </div>
                            <ArrowRight className="text-slate-600 group-hover:text-blue-500 transition-colors" />
                        </div>
                    </Link>

                    <Link to="/demo/empresa" className="block p-4 border border-slate-700 rounded-xl hover:border-purple-500 hover:bg-slate-800 transition-all group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                    <Building2 size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">Empresa</h3>
                                    <p className="text-sm text-slate-400">Para gestión corporativa</p>
                                </div>
                            </div>
                            <ArrowRight className="text-slate-600 group-hover:text-purple-500 transition-colors" />
                        </div>
                    </Link>

                    <div className="text-center pt-4">
                        <Link to="/" className="text-sm text-slate-500 hover:text-white transition-colors">
                            ← Volver al inicio
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
