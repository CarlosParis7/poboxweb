import React, { useState } from 'react';
import { FloatingPaths } from '../components/FloatingPaths';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Tracking from '../components/Tracking';
import Contact from '../components/Contact';
import CallToAction from '../components/CallToAction';
import AuthModal from '../components/Modal';
import DemoModal from '../components/DemoModal';


import HowItWorks from '../components/HowItWorks';

import BrandMarquee from '../components/BrandMarquee';
import MiamiAddressCard from '../components/MiamiAddressCard';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

const LandingPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    const handleOpenDemoModal = () => setIsDemoModalOpen(true);
    const handleCloseDemoModal = () => setIsDemoModalOpen(false);

    return (
        <div className="min-h-screen bg-background text-text-main font-sans selection:bg-primary/30 relative overflow-x-hidden">

            {/* Floating paths — global animated line texture */}
            <div className="fixed inset-0 pointer-events-none" aria-hidden="true" style={{ zIndex: 0 }}>
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>

            {/* Noise grain — global texture over flat dark sections */}
            <div
                className="fixed inset-0 pointer-events-none opacity-[0.028]"
                aria-hidden="true"
                style={{
                    zIndex: 1,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat',
                    backgroundSize: '256px 256px',
                }}
            />

            <Header onOpenModal={handleOpenModal} onOpenDemoModal={handleOpenDemoModal} />

            <main className="relative z-10">
                <Hero onOpenModal={handleOpenModal} />
                <BrandMarquee />
                <HowItWorks onOpenModal={handleOpenModal} />
                <MiamiAddressCard onOpenModal={handleOpenModal} />
                <Services onOpenDemoModal={handleOpenDemoModal} onOpenModal={handleOpenModal} />
                <Tracking />
                <Pricing onOpenModal={handleOpenModal} />
                <Contact />
                <CallToAction onOpenModal={handleOpenModal} />
            </main>

            <Footer />

            <AuthModal isOpen={isModalOpen} onClose={handleCloseModal} />
            <DemoModal isOpen={isDemoModalOpen} onClose={handleCloseDemoModal} />
        </div>
    );
};

export default LandingPage;
