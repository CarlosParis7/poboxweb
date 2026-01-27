import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Tracking from '../components/Tracking';
import Contact from '../components/Contact';
import CallToAction from '../components/CallToAction';
import AuthModal from '../components/Modal';
import DemoModal from '../components/DemoModal';
import MobileStickyCTA from '../components/MobileStickyCTA';

import HowItWorks from '../components/HowItWorks';

import BrandMarquee from '../components/BrandMarquee';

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

            {/* Mobile Sticky CTA */}
            <MobileStickyCTA onOpenModal={handleOpenModal} />

            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-[#0b1220] to-[#0b1220] pointer-events-none z-0" />

            <Header onOpenModal={handleOpenModal} onOpenDemoModal={handleOpenDemoModal} />

            <main className="relative z-10">
                <Hero onOpenModal={handleOpenModal} />
                <BrandMarquee />
                <HowItWorks onOpenModal={handleOpenModal} />
                <Services onOpenDemoModal={handleOpenDemoModal} onOpenModal={handleOpenModal} />
                <Tracking />
                <Pricing />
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
