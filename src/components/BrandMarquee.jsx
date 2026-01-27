import React from 'react';
import { motion } from 'framer-motion';

const brands = [
    { name: "Amazon", logo: "/brands/Amazon-Logo-White-Transparent.png" },
    { name: "eBay", logo: "/brands/ebay.svg" },
    { name: "Target", logo: "/brands/Target_logo.svg.png" },
    { name: "Nike", logo: "/brands/nikePNG.png" },
    { name: "Adidas", logo: "/brands/Adidas_logo.png" },
    { name: "Apple", logo: "/brands/Apple_logo_black.svg.png" },
    { name: "AliExpress", logo: "/brands/Aliexpress_logo.svg.png" },
    { name: "Copart", logo: "/brands/Copart_logo.svg.png" },
    { name: "Sephora", logo: "/brands/sephora-logo.svg" },
    { name: "Zara", logo: "/brands/Zara_(retailer)-Logo.wine.svg" },
    { name: "ASOS", logo: "/brands/ASOS_(retailer)-Logo.wine.svg" },
    { name: "H&M", logo: "/brands/hm.svg" },
    { name: "Ikea", logo: "/brands/Ikea logo.png" },
    { name: "StockX", logo: "/brands/StockX_logo.svg.png" },
    { name: "Gymshark", logo: "/brands/Gymshark-Logo.svg" },
    { name: "Michael Kors", logo: "/brands/Michael_Kors_(brand)_logo.svg.png" },
    { name: "Shein", logo: "/brands/shein-1.svg" },
    { name: "Alibaba", logo: "/brands/alibaba.png" },
    { name: "Walmart", logo: "/brands/Walmart_logo_(2025;_Alt).svg.png" },
    { name: "Best Buy", logo: "/brands/Best_Buy-Logo.wine.svg" }
];

const BrandCard = ({ brand }) => {
    const isApple = brand.name === 'Apple';
    const isSmallBrand = ['Best Buy', 'ASOS', 'Zara', 'Gymshark'].includes(brand.name);

    // Merging upstream 'Alibaba' into local list
    const isDarkLogo = ['Adidas', 'Nike', 'Zara', 'ASOS', 'StockX', 'Gymshark', 'Sephora', 'Michael Kors', 'Best Buy', 'Shein', 'Alibaba'].includes(brand.name);

    return (
        <div className="flex-shrink-0 mx-4 w-60 h-32 bg-[#0b1220] border border-white/5 rounded-2xl flex items-center justify-center group hover:border-primary/50 hover:bg-white/5 transition-all cursor-default relative overflow-hidden shadow-lg hover:shadow-primary/20">
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />

            {brand.logo ? (
                <img
                    src={brand.logo}
                    alt={brand.name}
                    className={`${isSmallBrand ? 'h-14 md:h-16' : 'h-10 md:h-12'} w-auto max-w-[70%] object-contain opacity-60 group-hover:opacity-100 transition-all duration-300 relative z-10 
                        ${(isApple || isDarkLogo) ? 'brightness-0 invert' : 'grayscale group-hover:grayscale-0'}
                    `}
                />
            ) : (
                <span className="text-xl font-bold text-white/50 group-hover:text-white transition-colors uppercase tracking-widest text-center leading-none font-sans z-10">
                    {brand.name}
                </span>
            )}
        </div>
    );
};

const BrandMarquee = () => {
    // Split brands into two rows for variety
    const row1 = [...brands, ...brands];
    const row2 = [...brands.reverse(), ...brands]; // Reverse for variety

    return (
        <section className="py-20 relative overflow-hidden flex flex-col items-center">
            <div className="container mx-auto px-4 mb-16 text-center relative z-20 max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    ¡Miles de tiendas a tu alcance!
                </h2>
                <p className="text-text-muted text-lg md:text-xl">
                    ¡El cielo es el límite! Compra en miles de tiendas online y nosotros nos encargamos del resto.
                </p>
            </div>

            <div className="relative flex flex-col gap-8 w-full max-w-7xl">
                {/* Row 1 */}
                <div className="flex overflow-hidden group mask-linear-gradient">
                    <motion.div
                        className="flex"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            duration: 60,
                            ease: "linear",
                            repeat: Infinity
                        }}
                    >
                        {row1.map((brand, idx) => (
                            <BrandCard key={`${brand.name}-${idx}-1`} brand={brand} />
                        ))}
                    </motion.div>
                </div>

                {/* Row 2 */}
                <div className="flex overflow-hidden group">
                    <motion.div
                        className="flex"
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{
                            duration: 60,
                            ease: "linear",
                            repeat: Infinity
                        }}
                    >
                        {row2.map((brand, idx) => (
                            <BrandCard key={`${brand.name}-${idx}-2`} brand={brand} />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BrandMarquee;
