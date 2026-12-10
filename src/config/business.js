// Datos del negocio: se cambian aquí y se actualizan en todo el sitio
// (landing, portal del cliente, footer, WhatsApp).

export const BRAND = {
    name: 'Urban Box',
    tagline: 'Del mundo a Panamá',
    city: 'Ciudad de Panamá, Panamá',
};

// Datos para facturas PDF. Lo que quede vacío no se imprime.
export const BILLING = {
    legalName: '',                    // razón social, p. ej. 'Urban Box S.A.'
    ruc: '',                          // p. ej. '155xxxxxx-2-20xx DV xx'
    address: '',                      // dirección fiscal en Panamá
    paymentInstructions: '',          // p. ej. 'Yappy al 6xxx-xxxx · Banco General Cta. Corriente ...'
    yappy: '',                        // número o @directorio de Yappy. Vacío = no se muestra "Paga con Yappy"
};

export const CONTACT = {
    whatsapp: '50700000000',          // solo dígitos, con código de país (507...)
    email: 'soporte@boxexpress.com',
    phone: '+507 0000-0000',
};

// Bodega en Miami: la dirección que el cliente pone al comprar en línea.
export const WAREHOUSE = {
    street: '2610 NW 89th Ct',
    city: 'Doral',
    state: 'FL',
    zip: '33172-1615',
    country: 'USA',
    phone: '+1 (786) 360-2816',
};

// Dirección completa del cliente, lista para pegar o enviar.
export const addressText = (name, locker) =>
    `${name} ${locker || ''}\n${WAREHOUSE.street}\n${WAREHOUSE.city}, ${WAREHOUSE.state} ${WAREHOUSE.zip}\n${WAREHOUSE.phone}`;

export const whatsappUrl = (text) =>
    `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Estados de un paquete, en orden. La base de datos solo acepta estos valores.
export const PACKAGE_STATUSES = ['En Miami', 'En Tránsito', 'En Aduana', 'Listo para Retiro', 'Entregado'];

export const STATUS_STYLES = {
    'En Miami': 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    'En Tránsito': 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    'En Aduana': 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    'Listo para Retiro': 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    'Entregado': 'bg-white/5 text-gray-300 border-white/10',
};

export const INVOICE_STATUSES = ['Pendiente', 'Pagada', 'Vencida', 'Anulada'];

export const INVOICE_STATUS_STYLES = {
    'Pendiente': 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    'Pagada': 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    'Vencida': 'bg-red-500/10 text-red-300 border-red-500/20',
    'Anulada': 'bg-white/5 text-gray-400 border-white/10',
};

// Tarifas por libra (Miami → Panamá). Mismas cifras en la landing (Pricing) y el portal.
export const RATES = {
    silver: 2.4,           // libra real o volumétrica, la mayor
    silverOne: 3.0,         // solo libra real
    volumetricDivisor: 166, // pulgadas³ / 166 = libras volumétricas
};
