import React from 'react';
import { motion } from 'framer-motion';

// Inline SVG paths for major brands to ensure they ALWAYS load
const BrandLogos = {
    Amazon: (props) => (
        <svg viewBox="0 0 24 24" role="img" fill="currentColor" {...props}>
            <path d="M13.676 12.38c-1.353.486-2.52.822-2.52 2.612 0 1.57 1.258 2.27 2.33 2.27 1.34 0 2.164-.78 2.164-2.276v-2.12c-.595-.205-1.27-.374-1.974-.486zM15.65 1.05c-6.83 0-11.85 4.887-11.85 11.59 0 5.487 3.99 10.31 9.774 10.31 3.2 0 6.06-1.487 7.99-3.923l-1.637-1.42c-1.397 1.636-3.418 2.82-5.91 2.82-3.834 0-6.702-3.13-6.702-7.5 0-4.665 3.123-7.85 7.152-7.85 3.96 0 6.136 2.052 6.136 5.253 0 3.24-1.912 4.965-4.52 4.965-1.467 0-2.396-.757-2.396-1.96 0-1.683 1.228-2.618 3.655-3.32l1.62-.468v-.522c0-1.57-1.12-2.27-2.73-2.27-1.742 0-2.592.83-2.71 2.32l-2.636-.29c.148-2.43 2.1-4.48 5.76-4.48 3.52 0 5.31 1.94 5.31 4.918v5.92c0 1.488.196 2.09.918 2.09.43 0 .82-.12 1.074-.293l.665 2.13c-.63.456-1.57.65-2.508.65-2.09 0-2.88-1.294-2.94-3.535-1.396 1.96-3.41 3.29-6.046 3.29-3.235 0-5.323-2.022-5.323-5.064 0-3.377 2.667-5.094 6.643-5.094.692 0 1.347.05 1.962.13v-.35c0-1.89-1.28-2.88-3.41-2.88-1.97 0-3.1.86-3.45 2.5l-2.65-.292c.55-2.75 3.03-4.57 6.46-4.57z" />
        </svg>
    ),
    Apple: (props) => (
        <svg viewBox="0 0 24 24" role="img" fill="currentColor" {...props}>
            <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.96 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
        </svg>
    ),
    Nike: (props) => (
        <svg viewBox="0 0 24 24" role="img" fill="currentColor" {...props}>
            <path d="M24 6.706c-2.39 1.445-8.232 4.093-13.639 4.093-6.697 0-10.239-2.28-10.332-2.348L0 8.528l.065.174c.48 1.3 5.4 14.502 14.346 14.502 3.844 0 7.23-1.442 8.718-2.64l.871-.698-1.737-2.6-1.503-2.247c-2.355-3.528-1.773-4.17-1.714-4.227l4.954-4.086z" />
        </svg>
    ),
    Adidas: (props) => (
        <svg viewBox="0 0 24 24" role="img" fill="currentColor" {...props}>
            <path d="M21.543 21.056l-3.322-11.472-3.794 1.1 2.333 8.043-.006 2.329h4.789zm-7.669 0l-1.89-6.526-3.638 1.054 1.326 4.545-.005.927h4.207zm-6.082 0l-.767-2.651-3.088.896.791 1.755h3.064z" />
        </svg>
    ),
    Target: (props) => (
        <svg viewBox="0 0 24 24" role="img" fill="currentColor" {...props}>
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19.34c-4.053 0-7.34-3.287-7.34-7.34 0-4.053 3.287-7.34 7.34-7.34 4.053 0 7.34 3.287 7.34 7.34 0 4.053-3.287 7.34-7.34 7.34zm0-11.722c-2.42 0-4.382 1.962-4.382 4.382 0 2.42 1.962 4.382 4.382 4.382 2.42 0 4.382-1.962 4.382-4.382 0-2.42-1.962-4.382-4.382-4.382z" />
        </svg>
    ),
    Mcdonalds: (props) => (
        <svg viewBox="0 0 24 24" role="img" fill="currentColor" {...props}>
            <path d="M4.6 24V11.23c0-3.6 2.083-4.8 3.655-4.8 2.053 0 3.328 1.636 3.636 3.42h.236c.219-1.393 1.486-3.42 3.864-3.42 2.671 0 3.395 2.103 3.407 5.76V24H24V10.2c0-3.793-1.632-6.54-5.228-6.54-3.153 0-4.35 2.37-4.436 2.553C14.07 3.52 11.83 3.66 11.83 3.66c-.347-.367-1.848-2.636-5.46-2.636-3.327 0-6.37 2.766-6.37 8V24h4.6z" />
        </svg>
    ),
    EBay: (props) => (
        <svg viewBox="0 0 24 24" role="img" fill="currentColor" {...props}>
            <path d="M7.7 7.23c-1.28 0-1.87.97-1.87 2.32 0 1.25.59 2.14 1.7 2.14 1.13 0 1.9-.9 1.9-2.22 0-1.46-.8-2.24-1.74-2.24zm0-1.5c1.88 0 3.32 1.4 3.32 3.7 0 2.4-1.48 3.73-3.23 3.73-1.85 0-3.25-1.34-3.25-3.66 0-2.27 1.34-3.77 3.16-3.77zm6.73.1c-1.12 0-1.83.6-2.07 1.4h-.05V5.9H11v8.78h1.4v-3.78c0-1.4.82-2.3 2.03-2.3 1.05 0 1.67.62 1.67 1.83v4.24H17.5v-4.5c0-1.8-1.03-2.83-2.68-2.83H14.8c-.22.65-.9 1.1-1.68 1.1-.98 0-1.78-.7-1.78-1.7 0-.97.8-1.77 1.78-1.77.78 0 1.45.46 1.68 1.1zm-1.67-1.77v.06zM19.1 5.9h1.4v8.78h-1.4V5.9zm.67-1.9a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8zm-15.6 1.9h1.53l1.83 5.47h.06L9.36 5.9h1.53l-2.6 7.02c-.73 1.98-1.7 2.9-3.3 2.9h-.6v-1.23h.48c.95 0 1.5-.54 1.9-1.6l-2.6-7.08z" />
        </svg>
    ),
    Generic: ({ name }) => (
        <span className="text-xs font-bold text-white transition-colors uppercase tracking-widest text-center leading-none">
            {name}
        </span>
    )
};

const brands = [
    { name: "Amazon", logo: BrandLogos.Amazon },
    { name: "Apple", logo: BrandLogos.Apple },
    { name: "Nike", logo: BrandLogos.Nike },
    { name: "Adidas", logo: BrandLogos.Adidas },
    { name: "Target", logo: BrandLogos.Target },
    { name: "eBay", logo: BrandLogos.EBay },
    { name: "Zara", component: true }, // Will fallback to text
    { name: "Ikea", component: true },
    { name: "Shein", component: true },
    { name: "Temu", component: true },
    { name: "AliExpress", component: true },
    { name: "Sephora", component: true },
    { name: "H&M", component: true },
    { name: "Sony", component: true },
    { name: "Samsung", component: true }
];

const BrandCard = ({ brand }) => {
    const LogoComponent = brand.logo;

    return (
        <div className="flex-shrink-0 mx-2 w-32 h-10 bg-[#0b1220] border border-white/5 rounded-lg flex items-center justify-center group hover:border-primary/50 hover:bg-white/5 transition-all cursor-default relative overflow-hidden shadow-lg hover:shadow-primary/20">
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />

            <div className="relative z-10 w-24 h-full flex items-center justify-center p-2">
                {LogoComponent ? (
                    <LogoComponent className="w-full h-full text-white/60 group-hover:text-white transition-colors duration-300" />
                ) : (
                    <span className="text-xs font-bold text-white/50 group-hover:text-white transition-colors uppercase tracking-widest text-center leading-none font-sans">
                        {brand.name}
                    </span>
                )}
            </div>
        </div>
    );
};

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
                            duration: 50,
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
