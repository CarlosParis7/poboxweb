# Urban Box — Del mundo a Panamá

Courier de casilleros Miami → Panamá: landing pública, portal del cliente y panel de administración.

**Producción:** https://www.urbanboxlogistic.com (también poboxweb.vercel.app) · rama `master` (Vercel despliega cada push).

## Qué incluye

| Parte | Ruta | Para qué |
|---|---|---|
| Landing | `/` | Tarifas, rastreo público por guía, registro |
| Portal cliente | `/client/*` | Su casillero `BOXU####`, paquetes, facturas, perfil |
| Panel admin | `/app/*` | Dashboard, **Recepción con pistola**, paquetes, clientes, facturas (PDF), proveedores |

### Recepción con pistola de código de barras (`/app/reception`)

La pistola USB/Bluetooth funciona como teclado; no hace falta instalar nada.

- **Recibir en Miami:** escanea la guía → escribe el casillero (sale el nombre del cliente) → peso → Enter. Se guarda como "En Miami".
- **Cambiar estado:** elige el estado (En Tránsito, En Aduana…) y escanea; cada guía se actualiza al instante.

Limpia las etiquetas USPS (prefijo 420+ZIP) y FedEx de 34 dígitos. Avisa duplicados y casilleros que no existen.

## Correr en local

Requiere Node 18+.

```bash
git clone https://github.com/carlosparis7/poboxweb.git
cd poboxweb
npm install
npm run dev        # http://localhost:5173
```

No necesita `.env`: usa por defecto el proyecto Supabase de producción (la anon key es pública; los datos los protege RLS). Para otro proyecto, copia `.env.example` a `.env`.

Otros comandos: `npm run build`, `npm run lint`, `npm test`.

## Marca

Logo en vector: `src/components/Logo.jsx` (`<Logo />` y `<LogoMark />`). Colores: azul `#177EF9`, navy `#0B223D` (paleta en `tailwind.config.js`). Archivos: `public/favicon.svg`, `public/logo.png`, `public/og-image.jpg`.

## Datos del negocio

Todo lo editable está en **`src/config/business.js`**: WhatsApp, teléfono, correo, dirección de la bodega en Miami, datos de facturación, tarifas por libra y estados de paquete.

## Base de datos (Supabase)

- Esquema completo, RLS, funciones y triggers: **`supabase/schema.sql`**.
- Al confirmar su correo, cada cliente nuevo recibe su casillero `BOXU####` (desde BOXU2001) automáticamente. En la dirección, la línea del nombre va así: `Carlos Paris BOXU2001`.
- Plantilla del correo de confirmación: `supabase/email-templates/confirm-signup.html` (pegar en Authentication → Email Templates).
- Authentication → URL Configuration: Site URL `https://www.urbanboxlogistic.com`, Redirect URLs `https://www.urbanboxlogistic.com/**` (y `http://localhost:5173/**` para probar en local).
- Para hacer admin a un usuario: `update public.users set role = 'admin' where id = '<uuid>';`

## Stack

React 18 · Vite 5 · Tailwind 3 · React Router 7 · Supabase · Vercel.
