import React, { useState, useEffect } from 'react';
import { Camera, X, CheckCircle, Package, MapPin, ScanLine, Loader2, Maximize } from 'lucide-react';

const ScannerModal = ({ isOpen, onClose, onConfirm }) => {
    // 'idle' -> 'scanning' -> 'processing' -> 'success'
    const [step, setStep] = useState('idle');
    const [data, setData] = useState(null);

    useEffect(() => {
        if (isOpen) {
            startScan();
        } else {
            reset();
        }
    }, [isOpen]);

    const startScan = () => {
        setStep('scanning');
        setData(null);

        // Simular escaneo y foto
        setTimeout(() => {
            setStep('processing');

            // Simular cálculo volumétrico y asignación
            setTimeout(() => {
                const weight = (Math.random() * 8 + 0.5).toFixed(1);
                const l = Math.floor(Math.random() * 20 + 10);
                const w = Math.floor(Math.random() * 20 + 10);
                const h = Math.floor(Math.random() * 20 + 10);
                const shelf = `P${Math.floor(Math.random() * 5 + 1)}-N${Math.floor(Math.random() * 3 + 1)}`;
                const tracking = `TBA${Math.floor(10000000 + Math.random() * 90000000)}`;

                setData({
                    trackingId: tracking,
                    weight: `${weight} lb`,
                    dimensions: `${l}x${w}x${h} cm`,
                    shelf: shelf,
                    client: 'Juan Perez', // Mock client
                    description: 'Casillero',
                    status: 'En Almacén'
                });
                setStep('success');
            }, 1500);

        }, 2500);
    };

    const reset = () => {
        setStep('idle');
        setData(null);
    };

    const handleConfirm = () => {
        if (onConfirm && data) {
            onConfirm(data);
        }
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in">
            <div className="bg-[#0B1220] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl shadow-primary/20 overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/5">
                    <div className="flex items-center gap-2">
                        <Camera size={18} className="text-primary" />
                        <h3 className="font-semibold text-white">Scanner de Almacén</h3>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-lg text-text-muted hover:text-white transition-colors">
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col items-center">

                    {/* Viewfinder Simulation */}
                    <div className="relative w-full aspect-square max-w-[280px] bg-black rounded-xl border border-white/5 overflow-hidden flex items-center justify-center mb-6">

                        {step === 'scanning' && (
                            <>
                                <div className="absolute inset-4 border-2 border-primary/30 rounded-lg"></div>
                                {/* Scanning Laser */}
                                <div className="absolute top-0 left-0 w-full h-0.5 bg-primary shadow-[0_0_15px_rgba(47,123,255,1)] animate-scan"></div>
                                <div className="z-10 text-primary animate-pulse flex flex-col items-center">
                                    <Maximize size={40} className="mb-2 opacity-50" />
                                    <span className="text-xs uppercase font-bold tracking-widest opacity-80">Buscando Etiqueta...</span>
                                </div>
                            </>
                        )}

                        {step === 'processing' && (
                            <div className="flex flex-col items-center text-primary">
                                <Loader2 size={32} className="animate-spin mb-3" />
                                <span className="text-sm font-medium">Capturando V/W y Foto...</span>
                            </div>
                        )}

                        {step === 'success' && (
                            <div className="relative w-full h-full bg-[#1E293B]">
                                {/* Mock Box Photo Background */}
                                <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=400&auto=format&fit=crop')] bg-cover bg-center"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)] mb-2 animate-in zoom-in">
                                        <CheckCircle size={32} className="text-white" />
                                    </div>
                                    <span className="text-emerald-400 font-bold">¡Captura Exitosa!</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Data Display */}
                    <div className="w-full space-y-3 min-h-[140px]">
                        {step === 'success' && data ? (
                            <div className="animate-in slide-in-from-bottom-2 fade-in space-y-2">
                                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                                    <div className="flex items-center gap-2 text-text-muted">
                                        <ScanLine size={16} /> <span className="text-sm">Tracking</span>
                                    </div>
                                    <span className="text-white font-mono font-bold">{data.trackingId}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center justify-center text-center">
                                        <Package size={16} className="text-purple-400 mb-1" />
                                        <span className="text-xs text-text-muted">Físico / Vol.</span>
                                        <span className="text-sm font-bold text-white">{data.weight}</span>
                                        <span className="text-[10px] text-text-muted">{data.dimensions}</span>
                                    </div>
                                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center text-center">
                                        <MapPin size={16} className="text-emerald-400 mb-1" />
                                        <span className="text-xs text-emerald-500/80">Estante Asignado</span>
                                        <span className="text-lg font-black text-emerald-400">{data.shelf}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="h-full flex items-center justify-center text-sm text-text-muted text-center px-8 border border-dashed border-white/10 rounded-xl bg-white/[0.02]">
                                {step === 'scanning' ? 'Apunta la cámara al código de barras o etiqueta del paquete.' : 'Procesando información con IA...'}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-4 border-t border-white/5 flex gap-3">
                    {step === 'success' ? (
                        <>
                            <button onClick={startScan} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors">
                                Descartar
                            </button>
                            <button onClick={handleConfirm} className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors shadow-lg shadow-emerald-500/25">
                                Ingresar a Inventario
                            </button>
                        </>
                    ) : (
                        <button onClick={onClose} className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors">
                            Cancelar
                        </button>
                    )}
                </div>
            </div>

            <style jsx>{`
                @keyframes scan {
                    0% { top: 0; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
                .animate-scan {
                    animation: scan 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                }
            `}</style>
        </div>
    );
};

export default ScannerModal;
