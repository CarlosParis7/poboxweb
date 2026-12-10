import { whatsappUrl } from '../config/business';

const CallToAction = ({ onOpenModal }) => (
    <section className="py-24 md:py-36 border-t border-white/[0.07]">
        <div className="container mx-auto px-6 md:px-4 max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-10">
            <h2 className="font-display font-extrabold text-white text-[2.5rem] md:text-[4rem] leading-[0.98] tracking-[-0.035em] max-w-[16ch]">
                Tu próxima compra ya puede venir a Panamá.
            </h2>
            <div className="flex flex-col gap-4 md:items-end shrink-0">
                <button onClick={onOpenModal} className="bg-primary hover:bg-primary-glow text-white px-9 py-4 rounded-xl font-bold text-lg transition-colors">
                    Abrir casillero gratis
                </button>
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors text-center">
                    o escríbenos por WhatsApp
                </a>
            </div>
        </div>
    </section>
);

export default CallToAction;
