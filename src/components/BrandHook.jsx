import React from 'react';

const BrandHook = () => {
    // Logos using Clearbit API for demo purposes
    const brands = [
        { name: 'H&M', logo: '/brands/hm.svg' },
        { name: 'eBay', logo: '/brands/ebay.svg' },
        { name: 'Shein', logo: '/brands/shein.svg' },
        { name: 'AliExpress', logo: '/brands/aliexpress.svg' },
        { name: 'Amazon', logo: '/brands/amazon.svg' }
    ];

    return (
        <section className="relative w-full bg-gray-100 py-16 -mt-10 mb-20 z-20">
            {/* Triangle Notch (Upwards) - connecting from hero or just decorative */}
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[20px] border-b-gray-100"></div>
            </div>

            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-2xl md:text-3xl font-medium text-gray-800 mb-12 leading-tight">
                    Ahorra tiempo y dinero realizando tus compras por <br className="hidden md:block" />
                    internet de manera fácil, rápida y segura
                </h2>

                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand) => (
                        <div key={brand.name} className="flex items-center justify-center w-24 h-12 md:w-32 md:h-16">
                            <img
                                src={brand.logo}
                                alt={`${brand.name} logo`}
                                className="max-w-full max-h-full object-contain mix-blend-multiply"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://placehold.co/120x60?text=${brand.name}`;
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrandHook;
