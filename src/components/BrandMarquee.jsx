import React from 'react';
import { STORES } from '../config/stores';
import { useT } from '../i18n/prefs';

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

// Logos that are dark-on-transparent need inverting to read on the dark surface.
const DARK_LOGOS = new Set(['Apple', 'Adidas', 'Nike', 'Zara', 'ASOS', 'StockX', 'Gymshark', 'Sephora', 'Michael Kors', 'Best Buy', 'Shein', 'Alibaba']);
const SMALL_LOGOS = new Set(['Best Buy', 'ASOS', 'Zara', 'Gymshark']);

const BrandLogo = ({ brand }) => {
    const dark = DARK_LOGOS.has(brand.name);
    const small = SMALL_LOGOS.has(brand.name);

    return (
        <Wrap slug={STORES.find(s => s.name === brand.name)?.slug}>
            <img
                src={brand.logo}
                alt={brand.name}
                loading="lazy"
                className={`brand-logo w-auto object-contain transition duration-300 ${small ? 'h-9 md:h-11' : 'h-7 md:h-8'} ${dark ? 'brightness-0 invert opacity-50 hover:opacity-90' : 'grayscale opacity-50 hover:grayscale-0 hover:opacity-100'}`}
            />
        </Wrap>
    );
};

// Las tiendas con página propia enlazan a ella.
const Wrap = ({ slug, children }) => {
    const cls = 'flex-shrink-0 w-40 md:w-48 flex items-center justify-center px-6';
    return slug ? <a href={`/envios/${slug}`} className={cls}>{children}</a> : <div className={cls}>{children}</div>;
};

const MarqueeRow = ({ items, duration, reverse = false }) => {
    // Duplicate the set so the -50% loop is seamless.
    const loop = [...items, ...items];
    return (
        <div className="marquee-row group flex overflow-hidden">
            <div
                className="marquee-track flex items-center"
                style={{ '--marquee-duration': `${duration}s`, '--marquee-direction': reverse ? 'reverse' : 'normal' }}
            >
                {loop.map((brand, idx) => (
                    <BrandLogo key={`${brand.name}-${idx}`} brand={brand} />
                ))}
            </div>
        </div>
    );
};

// Una sola fila con todas las marcas (login y registro).
export const BrandStrip = ({ duration = 70 }) => (
    <div className="marquee-mask"><MarqueeRow items={brands} duration={duration} /></div>
);

const BrandMarquee = () => {
    const half = Math.ceil(brands.length / 2);
    const top = brands.slice(0, half);
    const bottom = brands.slice(half);
    const t = useT();

    return (
        <section className="py-16 md:py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-4 mb-10 md:mb-14 max-w-7xl relative z-10">
                <h2 className="font-display font-extrabold text-white text-[2.25rem] md:text-[3.25rem] leading-[1.02] tracking-[-0.03em] mb-5">
                    {t('Compra donde ya compras')}
                </h2>
                <p className="text-text-muted text-lg leading-relaxed max-w-[46ch]">
                    {t('Amazon, Shein, AliExpress, Nike y cientos de tiendas más. Si envían a Miami, te lo traemos.')}
                </p>
            </div>

            <div className="marquee-mask flex flex-col gap-8 md:gap-10">
                <MarqueeRow items={top} duration={55} />
                <MarqueeRow items={bottom} duration={48} reverse />
            </div>
        </section>
    );
};

export default BrandMarquee;
