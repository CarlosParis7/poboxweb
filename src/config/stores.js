// Páginas "Compra en X y recíbelo en Panamá" (/envios/:slug). Consejos generales, sin promesas de cada tienda.
export const STORES = [
    {
        slug: 'amazon', name: 'Amazon', logo: '/brands/Amazon-Logo-White-Transparent.png',
        buy: 'electrónica, libros, cosas para la casa y casi todo lo demás',
        tips: [
            ['Agrega la dirección en tu cuenta', 'En "Your Addresses" crea una dirección nueva con tu nombre y tu casillero BOXU en Full name.'],
            ['Aprovecha el envío dentro de USA', 'Si tienes Prime o tu pedido califica para envío gratis, ese envío hasta nuestra bodega en Doral no te cuesta nada.'],
            ['Avisa tu compra', 'Pega el número de guía en tu panel para seguirla con el transportista hasta Miami.'],
        ],
    },
    {
        slug: 'shein', name: 'Shein', logo: '/brands/shein-1.svg', dark: true,
        buy: 'ropa, accesorios y cosas para el hogar',
        tips: [
            ['Compra en la tienda de Estados Unidos', 'Elige Estados Unidos como país de envío para que acepte tu dirección de Miami.'],
            ['Junta tus pedidos', 'Varias órdenes pequeñas pueden viajar juntas: pídenos consolidarlas y pagas un solo envío.'],
            ['Avisa tu compra', 'Pega el número de guía en tu panel para seguirla hasta nuestra bodega.'],
        ],
    },
    {
        slug: 'temu', name: 'Temu', logo: null,
        buy: 'accesorios, gadgets y cosas para la casa a buen precio',
        tips: [
            ['Envía a Estados Unidos', 'Configura Estados Unidos como región y usa tu dirección de Miami al pagar.'],
            ['Ten paciencia con el primer tramo', 'Muchos productos salen de Asia: el tiempo hasta Miami depende de Temu; desde Miami son 2 a 3 días.'],
            ['Avisa tu compra', 'Pega el número de guía en tu panel para seguirla hasta nuestra bodega.'],
        ],
    },
    {
        slug: 'ebay', name: 'eBay', logo: '/brands/ebay.svg',
        buy: 'artículos nuevos y usados, repuestos y coleccionables',
        tips: [
            ['Revisa desde dónde envía el vendedor', 'Si el vendedor está en USA, el paquete llega rápido a Miami.'],
            ['Pon tu casillero en el nombre', 'En la dirección de envío, Full name con tu nombre y tu BOXU.'],
            ['Avisa tu compra', 'Pega el número de guía en tu panel para seguirla hasta nuestra bodega.'],
        ],
    },
    {
        slug: 'nike', name: 'Nike', logo: '/brands/nikePNG.png', dark: true,
        buy: 'tenis, ropa deportiva y lanzamientos',
        tips: [
            ['Compra en la tienda de USA', 'Usa la versión de Estados Unidos de la tienda y tu dirección de Miami.'],
            ['Pon tu casillero en el nombre', 'En la dirección de envío, Full name con tu nombre y tu BOXU.'],
            ['Avisa tu compra', 'Pega el número de guía en tu panel para seguirla hasta nuestra bodega.'],
        ],
    },
    {
        slug: 'aliexpress', name: 'AliExpress', logo: '/brands/Aliexpress_logo.svg.png',
        buy: 'accesorios, repuestos y electrónica',
        tips: [
            ['Envía a Estados Unidos', 'Selecciona Estados Unidos como país de envío y usa tu dirección de Miami.'],
            ['Ten paciencia con el primer tramo', 'El envío desde China hasta Miami depende de AliExpress; desde Miami son 2 a 3 días.'],
            ['Avisa tu compra', 'Pega el número de guía en tu panel para seguirla hasta nuestra bodega.'],
        ],
    },
    {
        slug: 'walmart', name: 'Walmart', logo: '/brands/Walmart_logo_(2025;_Alt).svg.png',
        buy: 'electrónica, juguetes, cosas para la casa y supermercado no perecedero',
        tips: [
            ['Agrega la dirección en tu cuenta', 'Guarda tu dirección de Miami con tu nombre y tu casillero BOXU en Full name.'],
            ['Elige envío a domicilio', 'Selecciona envío (shipping), no retiro en tienda.'],
            ['Avisa tu compra', 'Pega el número de guía en tu panel para seguirla hasta nuestra bodega.'],
        ],
    },
];
