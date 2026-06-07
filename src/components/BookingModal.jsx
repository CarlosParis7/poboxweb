import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, ChevronLeft, ChevronRight, CheckCircle, User, Mail, ArrowRight, Loader2, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useScrollLock from '../hooks/useScrollLock';

const BookingModal = ({ isOpen, onClose }) => {
    const [step, setStep] = useState(1); // 1: Date/Time, 2: Info Form, 3: Success
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', notes: '' });

    // Mock Calendar Data (Current Month)
    const currentMonth = "Marzo 2024";
    const days = [
        { day: 1, available: true }, { day: 2, available: false }, { day: 3, available: false },
        { day: 4, available: true }, { day: 5, available: true }, { day: 6, available: true }, { day: 7, available: true },
        { day: 8, available: true }, { day: 9, available: false }, { day: 10, available: false },
        { day: 11, available: true }, { day: 12, available: true }, { day: 13, available: true }, { day: 14, available: true },
        { day: 15, available: true }, { day: 16, available: false }, { day: 17, available: false },
        { day: 18, available: true }, { day: 19, available: true }, { day: 20, available: true }, { day: 21, available: true },
        { day: 22, available: true }, { day: 23, available: false }, { day: 24, available: false },
        { day: 25, available: true }, { day: 26, available: true }, { day: 27, available: true }, { day: 28, available: true },
        { day: 29, available: true }, { day: 30, available: false }, { day: 31, available: false }
    ];

    const timeSlots = [
        "09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"
    ];

    // Custom hook to lock body scroll
    useScrollLock(isOpen);

    useEffect(() => {
        if (isOpen) {
            setStep(1);
            setSelectedDate(null);
            setSelectedTime(null);
        }

        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handleDateClick = (day) => {
        if (day.available) {
            setSelectedDate(day.day);
            setSelectedTime(null);
        }
    };

    const handleTimeSelect = (time) => {
        setSelectedTime(time);
    };

    const handleContinue = () => {
        if (selectedDate && selectedTime) {
            setStep(2);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep(3);
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            {/* Blocking Overlay */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300 cursor-pointer"
                onClick={onClose}
                aria-hidden="true"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative z-[1001] w-full max-w-4xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row h-[600px]"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Left Side: Summary / Visual */}
                <div className="w-full md:w-1/3 bg-[#0f1623] p-8 flex flex-col justify-between border-r border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">Agendar Llamada</h2>
                        <p className="text-gray-400 text-sm mb-6">
                            Selecciona una fecha y hora para conversar con nuestro equipo de expertos sobre tu operación logística.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-sm text-gray-300">
                                <Clock className="text-primary" size={18} />
                                <span>30 minutos</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-300">
                                <Phone className="text-primary" size={18} />
                                <span>Llamada / WhatsApp</span>
                            </div>
                        </div>
                    </div>

                    {(selectedDate || selectedTime) && step === 1 && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/5 rounded-xl p-4 border border-white/10"
                        >
                            <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Tu Selección</span>
                            <div className="text-white font-medium">
                                {selectedDate ? `${selectedDate} de ${currentMonth}` : "Selecciona fecha"}
                            </div>
                            {selectedTime && (
                                <div className="text-gray-300 text-sm mt-1">
                                    {selectedTime}
                                </div>
                            )}
                        </motion.div>
                    )}
                </div>

                {/* Right Side: Interactive Steps */}
                <div className="flex-1 bg-[#020617] relative">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full flex flex-col p-8 overflow-y-auto"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <button className="p-2 hover:bg-white/5 rounded-full text-gray-400"><ChevronLeft size={20} /></button>
                                    <span className="text-lg font-bold text-white">{currentMonth}</span>
                                    <button className="p-2 hover:bg-white/5 rounded-full text-gray-400"><ChevronRight size={20} /></button>
                                </div>

                                {/* Calendar Grid */}
                                <div className="grid grid-cols-7 gap-2 mb-8">
                                    {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'].map(d => (
                                        <div key={d} className="text-center text-xs font-medium text-gray-500 py-2">{d}</div>
                                    ))}
                                    {[...Array(4)].map((_, i) => <div key={`empty-${i}`} />)} {/* Offset padding */}
                                    {days.map((d, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleDateClick(d)}
                                            disabled={!d.available}
                                            className={`
                                                aspect-square rounded-full flex items-center justify-center text-sm font-medium transition-all
                                                ${selectedDate === d.day
                                                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-110'
                                                    : d.available
                                                        ? 'text-gray-300 hover:bg-white/10 hover:text-white'
                                                        : 'text-gray-700 cursor-not-allowed'}
                                            `}
                                        >
                                            {d.day}
                                        </button>
                                    ))}
                                </div>

                                {/* Time Slots */}
                                {selectedDate && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="space-y-3"
                                    >
                                        <h3 className="text-sm font-bold text-white mb-3">Horarios Disponibles</h3>
                                        <div className="grid grid-cols-3 gap-3">
                                            {timeSlots.map(time => (
                                                <button
                                                    key={time}
                                                    onClick={() => handleTimeSelect(time)}
                                                    className={`
                                                        py-2 px-3 rounded-lg text-sm font-medium border transition-all
                                                        ${selectedTime === time
                                                            ? 'bg-primary border-primary text-white shadow-md'
                                                            : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30 hover:text-white'}
                                                    `}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                <div className="mt-auto pt-8 flex justify-end">
                                    <button
                                        onClick={handleContinue}
                                        disabled={!selectedDate || !selectedTime}
                                        className="px-6 py-3 bg-white text-[#020617] rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Continuar <ArrowRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full flex flex-col p-8"
                            >
                                <button onClick={() => setStep(1)} className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6 transition-colors self-start">
                                    <ChevronLeft size={16} /> Volver al calendario
                                </button>

                                <h3 className="text-2xl font-bold text-white mb-2">Tus Datos</h3>
                                <p className="text-gray-400 text-sm mb-8">Completa la información para confirmar la reserva.</p>

                                <form onSubmit={handleSubmit} className="space-y-5 max-w-md">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                            <User size={16} className="text-primary" /> Nombre Completo
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none transition-all"
                                            placeholder="Ej. Juan Pérez"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                            <Mail size={16} className="text-primary" /> Email Corporativo
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none transition-all"
                                            placeholder="nombre@empresa.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                            <Phone size={16} className="text-primary" /> Teléfono / WhatsApp
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none transition-all"
                                            placeholder="+507 6000 0000"
                                        />
                                    </div>

                                    <div className="pt-6">
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full py-4 bg-primary hover:bg-primary-glow text-white rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all"
                                        >
                                            {isLoading ? <Loader2 className="animate-spin" /> : 'Confirmar Reserva'}
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-full flex flex-col items-center justify-center p-8 text-center"
                            >
                                <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-6 border border-green-500/20">
                                    <CheckCircle size={48} />
                                </div>
                                <h2 className="text-3xl font-bold text-white mb-2">¡Reserva Confirmada!</h2>
                                <p className="text-gray-400 max-w-sm mb-8">
                                    Hemos enviado los detalles de la reunión a <strong>{formData.email}</strong>.
                                </p>

                                <div className="bg-white/5 rounded-2xl p-6 w-full max-w-sm border border-white/10 mb-8">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-gray-500 text-sm">Fecha</span>
                                        <span className="text-white font-medium">{selectedDate} de {currentMonth}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-500 text-sm">Hora</span>
                                        <span className="text-white font-medium">{selectedTime}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={onClose}
                                    className="px-8 py-3 bg-white text-[#020617] rounded-xl font-bold hover:bg-gray-100 transition-colors"
                                >
                                    Volver al sitio
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};

export default BookingModal;
