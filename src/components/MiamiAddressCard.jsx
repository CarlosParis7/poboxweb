import React, { useState } from 'react';
import { Copy, CheckCircle2, MapPin, Building2, Phone, Box } from 'lucide-react';
import { motion } from 'framer-motion';

const MiamiAddressCard = () => {
    const [copiedField, setCopiedField] = useState(null);

    const addressData = {
        name: "Tu Nombre + BYT123",
        line1: "8450 NW 68th St",
        line2: "Mia 12345 (TU CASILLERO)",
        city: "Miami",
        state: "FL",
        zip: "33166",
        phone: "+1 (305) 555-0199"
    };

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    return (
        <section className="py-24 relative overflow-hidden bg-background">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Text Column */}
                    <div className="space-y-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                Tu dirección en USA
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                                Compra en Amazon, <br />
                                recibe en <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Panamá.</span>
                            </h2>
                            <p className="text-lg text-text-muted">
                                Te damos una dirección física en Miami, libre de impuestos (Tax-Free). 
                                Úsala como dirección de envío (Shipping Address) en tus tiendas favoritas y nosotros nos encargamos del resto.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {[
                                { icon: Box, text: "Tarifas desde $2.50 la libra" },
                                { icon: Building2, text: "Bodega libre de impuestos en Miami" },
                                { icon: MapPin, text: "Entregas en todo Panamá y sucursales" }
                            ].map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                                        <feature.icon size={16} />
                                    </div>
                                    <span className="text-text-main font-medium">{feature.text}</span>
                                </div>
                            ))}
                        </div>

                        <button className="bg-primary hover:bg-primary-glow text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1">
                            Abre tu casillero gratis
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
                                        <span className="text-white font-bold text-xs">BL</span>
                                    </div>
                                    <span className="text-white font-bold tracking-widest text-sm opacity-80">BYTELABS INC.</span>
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
                                            <span className={`font-mono text-sm ${item.highlight ? 'font-bold text-primary-light' : ''}`}>
                                                {item.value}
                                            </span>
                                            
                                            <button 
                                                onClick={() => handleCopy(item.value, item.field)}
                                                className={`p-1.5 rounded-md transition-colors ${
                                                    copiedField === item.field 
                                                        ? 'bg-green-500/20 text-green-400' 
                                                        : 'hover:bg-white/10 text-text-muted hover:text-white'
                                                }`}
                                                title="Copiar"
                                            >
                                                {copiedField === item.field ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Card Footer */}
                            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-text-muted">
                                <span>Shipping Address Example</span>
                                <span className="uppercase tracking-widest opacity-50 font-bold">VIP MEMBER</span>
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
