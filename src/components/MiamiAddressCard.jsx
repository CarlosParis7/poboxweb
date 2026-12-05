import React, { useState } from 'react';
import { Copy, CheckCircle2, MapPin, Building2, Phone, Box } from 'lucide-react';
import { motion } from 'framer-motion';
import { BRAND, WAREHOUSE } from '../config/business';

const MiamiAddressCard = ({ onOpenModal }) => {
    const [copiedField, setCopiedField] = useState(null);

    const addressData = {
        name: "Tu nombre completo",
        line1: WAREHOUSE.street,
        line2: "MIA-1001 (tu casillero)",
        city: WAREHOUSE.city,
        state: WAREHOUSE.state,
        zip: WAREHOUSE.zip,
        phone: WAREHOUSE.phone
    };

    const handleCopy = (text, field) => {
        navigator.clipboard?.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    return (
        <section className="py-24 relative overflow-hidden bg-background">

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Text Column */}
                    <div className="space-y-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent-soft text-sm font-medium mb-6">
                                Incluido gratis con tu cuenta
                            </div>
                            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight text-balance" style={{ letterSpacing: '-0.022em' }}>
                                Tu dirección de Miami,<br />
                                <span className="text-accent">libre de impuestos.</span>
                            </h2>
                            <p className="text-lg text-text-muted leading-relaxed">
                                Pégala como Shipping Address en Amazon, Shein o cualquier tienda de USA.
                                El estado de Florida no cobra sales tax, así que pagas menos por tus compras.
                            </p>
                        </div>

                        <div className="space-y-3.5">
                            {[
                                { icon: Box, text: "Tarifas desde $2.50 la libra" },
                                { icon: Building2, text: "Bodega propia en Miami, sin intermediarios" },
                                { icon: MapPin, text: "Entregas en todo Panamá y retiro en sucursal" }
                            ].map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <feature.icon size={18} strokeWidth={1.75} className="shrink-0 text-primary" />
                                    <span className="text-text-main">{feature.text}</span>
                                </div>
                            ))}
                        </div>

                        <button onClick={onOpenModal} className="bg-primary hover:bg-primary-glow text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1">
                            Obtén tu dirección en Miami
                        </button>
                    </div>

                    {/* Card Column */}
                    <div className="relative">
                        {/* Decorative background for card */}
                        <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent rounded-[2rem] blur-2xl opacity-50" />
                        
                        <motion.div 
                            initial={{ opacity: 0, y: 20, rotateX: 10 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="relative bg-gradient-to-br from-[#1a1c29] to-[#0A0D14] border border-white/10 p-8 rounded-[2rem] shadow-2xl overflow-hidden group"
                        >
                            {/* Card Header */}
                            <div className="flex justify-between items-start mb-10">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold text-xs">{BRAND.name.slice(0, 2).toUpperCase()}</span>
                                    </div>
                                    <span className="text-white font-bold tracking-widest text-sm opacity-80">{BRAND.name.toUpperCase()}</span>
                                </div>
                                <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-xs text-text-muted flex items-center gap-1.5">
                                    <MapPin size={12} className="text-primary"/>
                                    Miami, FL
                                </div>
                            </div>

                            {/* Card Body - Address Fields */}
                            <div className="space-y-5">
                                {[
                                    { label: 'Name / Full Name', value: addressData.name, field: 'name' },
                                    { label: 'Address Line 1', value: addressData.line1, field: 'line1' },
                                    { label: 'Address Line 2 (Apt, Suite, Unit)', value: addressData.line2, field: 'line2', highlight: true },
                                    { label: 'City, State, Zip', value: `${addressData.city}, ${addressData.state} ${addressData.zip}`, field: 'city' },
                                    { label: 'Phone Number', value: addressData.phone, field: 'phone' }
                                ].map((item) => (
                                    <div key={item.field} className="relative group/field">
                                        <div className="text-[10px] uppercase tracking-wider text-text-muted/70 mb-1 font-semibold">
                                            {item.label}
                                        </div>
                                        <div className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                                            item.highlight 
                                                ? 'bg-primary/5 border-primary/30 text-white' 
                                                : 'bg-white/5 border-white/5 hover:border-white/10 text-text-main'
                                        }`}>
                                            <span className={`font-mono text-sm ${item.highlight ? 'font-bold text-primary' : ''}`}>
                                                {item.value}
                                            </span>
                                            
                                            <button 
                                                onClick={() => handleCopy(item.value, item.field)}
                                                className={`p-1.5 rounded-md transition-colors ${
                                                    copiedField === item.field 
                                                        ? 'bg-green-500/20 text-green-400' 
                                                        : 'hover:bg-white/10 text-text-muted hover:text-white'
                                                }`}
                                                aria-label={`Copiar ${item.label}`}
                                            >
                                                {copiedField === item.field ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Card Footer */}
                            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-text-muted">
                                <span>Ejemplo · tu número de casillero llega al registrarte</span>
                            </div>

                            {/* Shine effect on hover */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 translate-x-[-100%] group-hover:translate-x-[100%] pointer-events-none" />
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MiamiAddressCard;
