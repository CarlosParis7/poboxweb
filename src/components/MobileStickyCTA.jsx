import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MobileStickyCTA = ({ onOpenModal }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past Hero (approx 500px)
            if (window.scrollY > 500) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden"
                >
                    <button
                        onClick={onOpenModal}
                        className="w-full bg-primary hover:bg-primary-glow text-white py-4 rounded-xl font-bold font-lg shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
                    >
                        Abrir casillero gratis
                        <ArrowRight size={20} />
                    </button>
                    {/* Safe area spacing for iOS home indicator */}
                    <div className="h-2 w-full" />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MobileStickyCTA;
