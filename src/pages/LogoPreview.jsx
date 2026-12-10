import { useState } from 'react';
import LogoIntro from '../components/LogoIntro';

// Vista previa de la animación del logo (para elegir dónde usarla).
const LogoPreview = () => {
    const [run, setRun] = useState(0);
    return (
        <div className="min-h-screen bg-background text-white flex flex-col">
            <div className="flex-1 grid place-items-center py-20">
                <LogoIntro key={`s${run}`} stacked />
            </div>
            <div className="grid md:grid-cols-2 border-t border-white/10">
                <div className="grid place-items-center py-16 border-b md:border-b-0 md:border-r border-white/10">
                    <LogoIntro key={`r${run}`} />
                </div>
                <div className="grid place-items-center py-16 bg-[#E6ECF3] text-[#0B223D]">
                    <LogoIntro key={`l${run}`} />
                </div>
            </div>
            <button onClick={() => setRun(r => r + 1)} className="fixed bottom-6 right-6 bg-primary hover:bg-primary-glow text-white font-bold px-6 py-3 rounded-xl">
                Repetir
            </button>
        </div>
    );
};

export default LogoPreview;
