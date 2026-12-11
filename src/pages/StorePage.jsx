import { useEffect } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Pricing from '../components/Pricing';
import ShippingLabel from '../components/ShippingLabel';
import { STORES } from '../config/stores';
import { useT } from '../i18n/prefs';

// Una página por tienda para quien busca "comprar en Shein desde Panamá" y similares.
const useMeta = (title, description) => {
    useEffect(() => {
        const tag = document.querySelector('meta[name="description"]');
        const prev = [document.title, tag?.content];
        document.title = title;
        tag?.setAttribute('content', description);
        return () => { document.title = prev[0]; tag?.setAttribute('content', prev[1]); };
    }, [title, description]);
};

const StorePage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const t = useT();
    const store = STORES.find(s => s.slug === slug);
    useMeta(
        store ? `${t('Compra en {name} desde Panamá', store)} | Urban Box` : 'Urban Box',
        store ? t('Usa tu casillero gratis en Miami para comprar en {name} y recibir en Panamá en 2 a 3 días. Así se pone la dirección y así sigues tu paquete.', store) : '',
    );
    if (!store) return <Navigate to="/" replace />;
    const open = () => navigate('/registro');

    return (
        <div className="min-h-screen bg-background text-text-main">
            <Header onOpenModal={open} />
            <main className="container mx-auto px-6 md:px-4 max-w-7xl">
                <section className="grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center pt-12 md:pt-20 pb-20">
                    <div>
                        {store.logo && (
                            <img src={store.logo} alt="" className={`brand-logo h-8 w-auto mb-8 opacity-80 ${store.dark ? 'brightness-0 invert' : ''}`} />
                        )}
                        <h1 className="font-display font-extrabold text-white leading-[0.98] tracking-[-0.035em]" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)', textWrap: 'balance' }}>
                            {t('Compra en {name} y recíbelo en Panamá', store)}
                        </h1>
                        <p className="mt-6 text-lg md:text-xl text-text-muted leading-relaxed max-w-[44ch]">
                            {t('Con tu casillero gratis en Miami compras en {name} {buy}. Lo recibimos en nuestra bodega de Doral y llega a Panamá en 2 a 3 días.', { name: store.name, buy: t(store.buy) })}
                        </p>
                        <button onClick={open} className="mt-9 bg-primary hover:bg-primary-glow text-snow px-8 py-4 rounded-xl font-bold transition-colors">
                            {t('Abrir casillero gratis')}
                        </button>
                    </div>
                    <ShippingLabel className="max-w-[460px] w-full mx-auto -rotate-2" />
                </section>

                <section className="py-16 border-t border-white/10">
                    <h2 className="font-display font-extrabold text-white text-[2rem] md:text-[2.75rem] leading-[1.02] tracking-[-0.03em]">
                        {t('Cómo comprar en {name}', store)}
                    </h2>
                    <ol className="mt-12 grid md:grid-cols-3 gap-10 md:gap-8">
                        {store.tips.map(([title, body], i) => (
                            <li key={title} className="flex md:block gap-5">
                                <span className="shrink-0 w-10 h-10 rounded-full bg-primary text-snow font-display font-extrabold text-lg grid place-items-center">{i + 1}</span>
                                <div className="md:mt-6">
                                    <h3 className="font-display text-xl font-bold text-white tracking-[-0.02em]">{t(title)}</h3>
                                    <p className="mt-2 text-text-muted leading-relaxed max-w-[36ch]">{t(body)}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>
            </main>

            <Pricing onOpenModal={open} />

            <nav aria-label={t('Otras tiendas')} className="container mx-auto px-6 md:px-4 max-w-7xl pt-16">
                <h2 className="font-display text-xl font-bold text-white">{t('También desde')}</h2>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-text-muted">
                    {STORES.filter(s => s.slug !== slug).map(s => (
                        <li key={s.slug}><Link to={`/envios/${s.slug}`} className="hover:text-white underline decoration-white/20 underline-offset-4">{s.name}</Link></li>
                    ))}
                </ul>
            </nav>
            <Footer />
        </div>
    );
};

export default StorePage;
