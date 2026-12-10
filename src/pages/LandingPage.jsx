import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Tracking from '../components/Tracking';
import Contact from '../components/Contact';
import CallToAction from '../components/CallToAction';


import HowItWorks from '../components/HowItWorks';

import BrandMarquee from '../components/BrandMarquee';
import MiamiAddressCard from '../components/MiamiAddressCard';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';
import IntroSplash from '../components/IntroSplash';

const LandingPage = () => {
    const navigate = useNavigate();
    // Intro del logo: una vez por sesión del navegador.
    const [intro, setIntro] = useState(() => !sessionStorage.getItem('intro-seen'));
    const endIntro = useCallback(() => { sessionStorage.setItem('intro-seen', '1'); setIntro(false); }, []);

    // Llega desde otra página con /#seccion: bajar a esa sección cuando ya está pintada.
    useEffect(() => {
        const id = /^#[\w-]+$/.test(window.location.hash) && window.location.hash.slice(1);
        const el = id && document.getElementById(id);
        if (el) setTimeout(() => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90 }), 300);
    }, []);

    // Enlaces de confirmación que caen en la portada (con o sin error) van al login.
    if (/access_token=|error_code=/.test(window.location.hash)) {
        window.location.replace('/login' + window.location.hash);
    }

    // Enlaces viejos a /#registro.
    if (window.location.hash === '#registro') return <Navigate to="/registro" replace />;

    // Todos los botones "Abrir casillero" llevan al registro.
    const handleOpenModal = () => navigate('/registro');


    return (
        <div className="min-h-screen bg-background text-text-main font-sans selection:bg-primary/30 relative overflow-x-hidden">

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

            <Header onOpenModal={handleOpenModal} />

            <main className="relative z-10">
                <Hero onOpenModal={handleOpenModal} />
                <BrandMarquee />
                <HowItWorks />
                <MiamiAddressCard />
                <Services />
                <Tracking />
                <Pricing onOpenModal={handleOpenModal} />
                <Contact />
                <CallToAction onOpenModal={handleOpenModal} />
            </main>

            <Footer />
            {intro && <IntroSplash onDone={endIntro} />}
        </div>
    );
};

export default LandingPage;
