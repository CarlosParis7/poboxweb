import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PlatformFeatures from '../components/PlatformFeatures';
import Services from '../components/Services';
import Tracking from '../components/Tracking';
import About from '../components/About';
import Contact from '../components/Contact';
import CallToAction from '../components/CallToAction';
import Modal from '../components/Modal';
import DemoModal from '../components/DemoModal';

import BrandMarquee from '../components/BrandMarquee';

import Pricing from '../components/Pricing';

const LandingPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

    return (
        <div className="min-h-screen w-full relative overflow-x-hidden selection:bg-primary selection:text-white scroll-smooth">
            {/* Background Gradients */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-[#0F172A] to-transparent opactity-50" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 flex flex-col items-center w-full">
                <Header onOpenModal={() => setIsModalOpen(true)} onOpenDemoModal={() => setIsDemoModalOpen(true)} />

                <main className="w-full max-w-7xl px-4 md:px-8 space-y-24">
                    <Hero onOpenModal={() => setIsModalOpen(true)} />
                    <About />
                    <Services />
                </main>

                <BrandMarquee />

                <main className="w-full max-w-7xl px-4 md:px-8 space-y-24 mt-24">
                    <Tracking />
                    <Pricing />
                    <Contact />
                </main>

                <footer className="w-full py-12 mt-24 border-t border-white/10 relative z-10 bg-[#0B1220]/80 backdrop-blur-md">
                    <div className="container mx-auto px-4 text-center">
                        <p className="text-text-muted">© 2026 BoxExpress. Todos los derechos reservados.</p>
                    </div>
                </footer>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
        </div>
    );
};

export default LandingPage;
