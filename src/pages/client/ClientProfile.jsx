import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { WAREHOUSE, addressText } from '../../config/business';
import { showLocker } from '../../utils/scan';
import { Section, btnPrimary } from '../../components/account/ui';
import PersonalInfo from '../../components/account/PersonalInfo';
import Addresses from '../../components/account/Addresses';
import Authorized from '../../components/account/Authorized';
import { Notifications, Security, Appearance } from '../../components/account/Preferences';
import { useT } from '../../i18n/prefs';

const INDEX = [
    ['miami', 'Dirección en Miami'],
    ['personal', 'Información personal'],
    ['direcciones', 'Direcciones en Panamá'],
    ['entrega', 'Entrega a domicilio'],
    ['autorizados', 'Personas autorizadas'],
    ['avisos', 'Avisos'],
    ['seguridad', 'Seguridad'],
    ['apariencia', 'Idioma y tema'],
];

const MiamiAddress = ({ name, locker }) => {
    const [copied, setCopied] = useState(false);
    const t = useT();
    const copy = () => {
        navigator.clipboard?.writeText(addressText(name, locker));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <div className="rounded-2xl bg-[#F4F7FB] text-[#0B223D] ring-1 ring-[#0B223D]/10 p-6 sm:p-7 max-w-lg">
            <p className="font-mono text-2xl font-bold tracking-wide">{name} {locker}</p>
            <p className="mt-3 leading-relaxed text-[#33475b]">
                {WAREHOUSE.street}<br />{WAREHOUSE.city}, {WAREHOUSE.state} {WAREHOUSE.zip}<br />{WAREHOUSE.country}, {WAREHOUSE.phone}
            </p>
            <button onClick={copy} className={`${btnPrimary} mt-5`}>
                {copied ? <Check size={18} /> : <Copy size={18} />} {t(copied ? 'Copiada' : 'Copiar dirección')}
            </button>
        </div>
    );
};

const ClientProfile = () => {
    const { profile, user, reloadProfile } = useAuth();
    const t = useT();
    const name = profile?.name || user?.email || t('Cliente');
    const locker = showLocker(profile?.locker_id) || t('Asignando…');

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-[2.25rem] md:text-[2.75rem] font-extrabold tracking-[-0.03em] text-white leading-none">{t('Mi cuenta')}</h1>
            <p className="mt-3 text-text-muted">{t('Tus datos, a dónde llevamos tus paquetes y quién puede retirarlos.')}</p>

            {/* Índice: fila deslizable en móvil, columna fija en escritorio. */}
            <div className="mt-8 lg:grid lg:grid-cols-[190px_1fr] lg:gap-12">
                <nav aria-label={t('Secciones de Mi cuenta')} className="-mx-4 px-4 mb-6 flex gap-2 overflow-x-auto lg:mx-0 lg:px-0 lg:mb-0 lg:flex-col lg:gap-0 lg:sticky lg:top-28 lg:self-start lg:border-l lg:border-white/10">
                    {INDEX.map(([id, label]) => (
                        <a key={id} href={`#${id}`}
                            className="shrink-0 whitespace-nowrap rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 hover:text-white lg:rounded-none lg:border-0 lg:border-l-2 lg:border-transparent lg:-ml-px lg:px-4 lg:py-2 lg:hover:border-primary">
                            {t(label)}
                        </a>
                    ))}
                </nav>

                <div className="min-w-0">
                    <Section id="miami" title="Dirección en Miami" hint="Pégala como Shipping Address en cada tienda, con tu nombre y casillero tal cual.">
                        <MiamiAddress name={name} locker={locker} />
                    </Section>
                    {profile?.id && (
                        <>
                            <Section id="personal" title="Información personal" hint="Tu nombre, foto y contacto. Los datos de factura solo si los necesitas.">
                                <PersonalInfo key={profile.id} profile={profile} email={user?.email || profile.email || ''} onSaved={reloadProfile} />
                            </Section>
                            <Addresses profile={profile} onSaved={reloadProfile} />
                            <Section id="autorizados" title="Personas autorizadas" hint="Quien tú elijas puede retirar tus paquetes mostrando su código QR y su documento.">
                                <Authorized profile={profile} locker={locker} />
                            </Section>
                            <Section id="avisos" title="Avisos" hint="Por dónde te contamos cómo va tu paquete.">
                                <Notifications profile={profile} onSaved={reloadProfile} />
                            </Section>
                            <Section id="seguridad" title="Seguridad" hint="Tu contraseña y los dispositivos con tu cuenta abierta.">
                                <Security user={user} />
                            </Section>
                        </>
                    )}
                    <Section id="apariencia" title="Idioma y tema" hint="Cómo se ve la app en este dispositivo.">
                        <Appearance />
                    </Section>
                </div>
            </div>
        </div>
    );
};

export default ClientProfile;
