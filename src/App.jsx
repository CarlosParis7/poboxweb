import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PlatformFeatures from './components/PlatformFeatures';
import Services from './components/Services';
import Tracking from './components/Tracking';
import Contact from './components/Contact';
import Modal from './components/Modal';
import DemoModal from './components/DemoModal';
import CallToAction from './components/CallToAction';

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

    return (
        <div className="min-h-screen w-full relative overflow-x-hidden selection:bg-primary selection:text-white scroll-smooth">
            {/* Background Decor */}
            <div className="fixed inset-0 z-0 bg-background">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[150px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/5 blur-[120px]" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center w-full">
                <Header onOpenModal={() => setIsModalOpen(true)} onOpenDemoModal={() => setIsDemoModalOpen(true)} />

                <main className="w-full max-w-7xl px-4 md:px-8 space-y-24">
                    <Hero onOpenModal={() => setIsModalOpen(true)} onOpenDemoModal={() => setIsDemoModalOpen(true)} />
                    <PlatformFeatures onOpenDemoModal={() => setIsDemoModalOpen(true)} />
                    <About />
                    <Services />
                    <Tracking />
                    <CallToAction onOpenDemoModal={() => setIsDemoModalOpen(true)} />
                    <Contact />
                </main>

                <footer className="w-full mt-24 py-12 border-t border-white/5 text-center glass">
                    <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4">
                        <div className="flex items-center gap-2 text-white font-bold opacity-50">
                            <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center">
                                <div className="w-3 h-3 bg-white/50 rounded-sm" />
                            </div>
                            BoxExpress
                        </div>
                        <p className="text-text-muted text-sm">
                            © 2024 BoxExpress. Tecnología futurista para envíos reales.
                        </p>
                    </div>
                </footer>
            </div >

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
        </div >
    );
}

export default App;
