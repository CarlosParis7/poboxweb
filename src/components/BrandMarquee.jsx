import React, { useState } from 'react';
import { motion } from 'framer-motion';

const brands = [
    "Amazon", "eBay", "Target", "Nike", "Adidas",
    "Apple", "AliExpress", "Temu", "Sephora", "Zara",
    "ASOS", "Ikea", "StockX", "Gymshark", "Michael Kors",
    "Shein", "Alibaba"
];

const BrandCard = ({ name }) => (
    <div className="flex-shrink-0 mx-2 w-32 h-10 bg-[#0b1220] border border-white/5 rounded-lg flex items-center justify-center group hover:border-primary/50 hover:bg-white/5 transition-all cursor-default relative overflow-hidden shadow-lg hover:shadow-primary/20">
        {/* Hover Glow */}
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />

        <span className="text-xs font-bold text-white/50 group-hover:text-white transition-colors uppercase tracking-widest text-center leading-none font-sans z-10">
            {name}
        </span>
    </div>
);

const BrandMarquee = () => {
    // Split brands into two rows for variety
    const row1 = [...brands, ...brands];
    const row2 = [...brands.reverse(), ...brands]; // Reverse for variety

    return (
        <section className="py-20 relative overflow-hidden flex flex-col items-center">
            <div className="container mx-auto px-4 mb-10 text-center relative z-20 max-w-2xl">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    ¡Miles de tiendas a tu alcance!
                </h2>
                <p className="text-text-muted text-sm md:text-base">
                    ¡El cielo es el límite! Compra en miles de tiendas online y nosotros nos encargamos del resto.
                </p>
            </div>

            <div className="relative flex flex-col gap-4 w-full max-w-5xl">
                {/* Row 1 */}
                <div className="flex overflow-hidden group mask-linear-gradient">
                    <motion.div
                        className="flex"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            duration: 50,
                            ease: "linear",
                            repeat: Infinity
                        }}
                    >
                        {row1.map((brand, idx) => (
                            <BrandCard key={`${brand}-${idx}-1`} name={brand} />
                        ))}
                    </motion.div>
                </div>

                {/* Row 2 */}
                <div className="flex overflow-hidden group">
                    <motion.div
                        className="flex"
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{
                            duration: 50,
                            ease: "linear",
                            repeat: Infinity
                        }}
                    >
                        {row2.map((brand, idx) => (
                            <BrandCard key={`${brand}-${idx}-2`} name={brand} />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BrandMarquee;
