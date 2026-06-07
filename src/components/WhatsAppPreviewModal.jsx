import React, { useState } from 'react';
import { X, MessageCircle, Send, Check } from 'lucide-react';

const WhatsAppPreviewModal = ({ isOpen, onClose, operation }) => {
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    if (!isOpen || !operation) return null;

    const handleSend = () => {
        setSending(true);
        setTimeout(() => {
            setSending(false);
            setSent(true);
            setTimeout(() => {
                onClose();
                setSent(false);
            }, 2000);
        }, 1500);
    };

    // Construct the WhatsApp message based on operation status
    const messageLines = [
        `🔔 *BoxExpress Notificación*`,
        ``,
        `Hola *${operation.client}*,`,
        `Te informamos que tu envío *${operation.id}* ha cambiado de estado.`,
        ``,
        `📦 *Estado Actual:* ${operation.status.toUpperCase()}`,
        `📍 *Ruta:* ${operation.origin} ➔ ${operation.destination || operation.dest || 'Destino'}`,
        ``,
        `Puedes ver más detalles ingresando a tu portal corporativo.`,
        `¡Gracias por confiar en BoxExpress!`
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in">
            <div className="bg-[#0B1220] border border-white/10 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden flex flex-col relative">

                {/* Header */}
                <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <MessageCircle size={20} />
                        <h3 className="font-semibold">Simular WhatsApp API</h3>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                        <X size={18} />
                    </button>
                </div>

                {/* WhatsApp Chat Viewport */}
                <div className="bg-[#EFEAE2] p-4 flex-1 h-80 overflow-y-auto relative" style={{ backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')", backgroundSize: 'cover' }}>

                    {/* The Message Bubble */}
                    <div className="bg-white rounded-lg rounded-tr-none p-3 shadow-sm max-w-[85%] ml-auto mb-4 relative">
                        <div className="text-[13px] text-[#111B21] whitespace-pre-wrap leading-relaxed">
                            {messageLines.join('\n')}
                        </div>
                        <div className="text-[10px] text-gray-400 text-right mt-1 flex items-center justify-end gap-1">
                            12:00 PM <Check size={12} className="text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 bg-white/5 border-t border-white/10 flex justify-end">
                    <button
                        onClick={handleSend}
                        disabled={sending || sent}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg ${sent
                                ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                                : 'bg-[#25D366] hover:bg-[#1DA851] text-white shadow-[#25D366]/20'
                            }`}
                    >
                        {sending ? (
                            <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Enviando API...</span>
                        ) : sent ? (
                            <span className="flex items-center gap-2"><Check size={18} /> Enviado</span>
                        ) : (
                            <span className="flex items-center gap-2"><Send size={18} /> Disparar Evento</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WhatsAppPreviewModal;
