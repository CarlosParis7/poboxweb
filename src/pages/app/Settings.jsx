import React from 'react';
import { Save } from 'lucide-react';

const Settings = () => {
    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Configuración</h1>
                <p className="text-text-muted">Datos de la empresa y preferencias del sistema.</p>
            </div>

            <div className="glass-card p-8 rounded-2xl text-white">
                <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Información de la Empresa</h3>

                <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-muted">Nombre de la Empresa</label>
                            <input
                                type="text"
                                defaultValue="BoxExpress"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-muted">RUC / NIT / Tax ID</label>
                            <input
                                type="text"
                                defaultValue="900.123.456-7"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-muted">Dirección Bodega (USA)</label>
                            <input
                                type="text"
                                defaultValue="8400 NW 25th St, Doral, FL"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-muted">Teléfono Contacto</label>
                            <input
                                type="text"
                                defaultValue="+507 6987-1234"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-muted">Términos y Condiciones (Footer Factura)</label>
                        <textarea
                            rows={4}
                            defaultValue="Gracias por su preferencia. El pago debe realizarse dentro de los 5 días hábiles."
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                        />
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button type="button" className="bg-primary hover:bg-primary-glow text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all flex items-center gap-2">
                            <Save size={18} />
                            Guardar Cambios
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Settings;
