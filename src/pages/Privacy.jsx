import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { BRAND, CONTACT } from '../config/business';
import { useT } from '../i18n/prefs';

const SECTIONS = [
    ['Qué datos recogemos', 'Tu nombre, correo, teléfono y dirección de entrega en Panamá. Si entras con Google, solo recibimos tu nombre, correo y foto de perfil. También guardamos los datos de tus paquetes: tracking, tienda, peso, contenido declarado y facturas.'],
    ['Para qué los usamos', 'Para asignarte un casillero, recibir y enviar tus paquetes, avisarte de su estado, cobrarte el servicio y presentar la documentación que exige la aduana de Panamá. De vez en cuando te enviamos ofertas de Urban Box por correo: cada correo trae un enlace para darte de baja, y también puedes apagarlas en "Mi Cuenta". No compartimos tus datos con anunciantes.'],
    ['Con quién los compartimos', 'Solo con quien hace falta para entregar tu paquete: aerolíneas, agentes de carga y la Autoridad Nacional de Aduanas. Nunca vendemos tus datos.'],
    ['Dónde se guardan', 'En servidores seguros de nuestros proveedores (Supabase y Vercel), con acceso restringido a nuestro personal.'],
    ['Tus derechos', 'Puedes ver y corregir tus datos desde "Mi Cuenta", o pedirnos que borremos tu cuenta escribiendo a nuestro correo de soporte.'],
];

const Privacy = () => {
    const t = useT();
    return (
    <div className="min-h-screen bg-background text-text-main">
        <div className="max-w-3xl mx-auto px-6 py-10">
            <Link to="/"><Logo /></Link>
            <h1 className="font-display text-4xl font-extrabold mt-12">{t('Política de privacidad')}</h1>
            <p className="text-text-muted mt-2">{t('Última actualización: diciembre 2026')}</p>
            <p className="mt-8 text-text-muted leading-relaxed">
                {t('En {name} cuidamos tus datos. Esta página explica qué información recogemos cuando usas nuestro casillero en Miami y qué hacemos con ella.', BRAND)}
            </p>
            {SECTIONS.map(([title, body]) => (
                <section key={title} className="mt-8">
                    <h2 className="font-display text-xl font-bold">{t(title)}</h2>
                    <p className="mt-2 text-text-muted leading-relaxed">{t(body)}</p>
                </section>
            ))}
            <section className="mt-8">
                <h2 className="font-display text-xl font-bold">{t('Contacto')}</h2>
                <p className="mt-2 text-text-muted">
                    <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a>
                </p>
            </section>
        </div>
    </div>
    );
};

export default Privacy;
