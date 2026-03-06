# Product Requirements Document (PRD) - BoxExpress

## 1. Visión del Producto
BoxExpress es una plataforma integral SaaS (Software as a Service) diseñada para empresas de logística, importaciones y casilleros (PO Box), basada inicialmente en Panamá pero escalable internacionalmente. Su objetivo principal es digitalizar y automatizar el ciclo logístico completo de un paquete, desde su recepción en bodega (Miami) hasta la entrega al cliente final, gestionando simultáneamente la métrica financiera, facturación, cotizaciones y reportes operativos.

## 2. Objetivos Principales
- **Automatización Robusta**: Reducir el trabajo manual y la dependencia de hojas de cálculo de Excel o mensajes fragmentados de WhatsApp.
- **Transparencia para el Cliente**: Proveer un portal de autogestión moderno para que el cliente rastree su mercancía, descargue sus facturas y pre-alerte paquetes.
- **Control Operativo (Vista 360°)**: Ofrecer a los dueños y administradores un panel de control avanzado que abarque ingresos, retornos financieros (ROI/Profit), paquetes en tránsito, estado de cuenta y administración de proveedores logísticos.

---

## 3. Interfaces del Sistema

El ecosistema digital consta de cuatro frentes principales integrados:

### 3.1. Landing Page B2C
- Portal público de alta conversión para captación de clientes finales.
- Secciones principales: Beneficios, Cómo Funciona, Calculadora Rápida de Tarifas, Planes/Precios, y Registro.

### 3.2. Landing Page B2B (Empresas)
- Portal orientado a la captación de clientes corporativos para servicios de importación a gran escala y manejo de carga pesada.
- Acceso rápido a demostraciones para cuentas Enterprise.

### 3.3. Panel Administrativo (ByteLabs Control Panel)
La "torre de control" para el equipo interno u operadores logísticos.
- Funcionalidades: Control de roles, analítica, reportería, facturación, gestión aduanal.

### 3.4. Portal del Cliente Privado
Interfaz amigable donde el cliente (B2C o B2B) gestiona sus solicitudes comerciales, transacciones y seguimiento de envíos.

---

## 4. Funcionalidades Detalladas (Core Features)

### 4.1. Panel Administrativo (Admin Workspace)
- **Dashboard Global**: KPIs operativos (Paquetes recibidos vs entregados), estado de facturas (ingresos pendientes vs liquidados) y notificaciones estilo "Alerta" (ej. facturas vencidas).
- **Gestión de Paquetes**: 
  - Alta de paquetes con tracking number internacional, asignación de cliente, peso volumétrico y tarifa aplicable.
  - Actualización de estatus (En Miami, En Tránsito, En Aduana, Listo para Retiro, Entregado).
  - Escáner rápido de códigos de barra para registro masivo en bodega.
- **Gestión de Clientes (CRM)**: Alta, suspensión y modificación de clientes. Exportación de directorios a Excel y revisión de historial transaccional individualizado.
- **Cotizador Logístico**: Calculadora avanzada de márgenes operativos. Calcula ingresos y gastos (naviera, transporte, aduana). Cuenta con alertas preventivas para proteger la rentabilidad de un negocio (ej. "Alerta de Margen Mayor al 50%").
- **Control de Facturación**: 
  - Creador de facturas en PDF, generadas dinámicamente.
  - Gestión de estatus: Pendiente, Pagada, Vencida, Anulada.
  - Descarga nativa y visualización rápida del documento desde la tabla.
- **Módulo de Operaciones**: Análisis en tiempo real de rentabilidad, consolidación de carga en contenedores (Aéreo/Marítimo), control de BL (Bill of Lading) y AWBs (Air Waybills).
- **Proveedores y Gastos**: Catálogo de proveedores logísticos (Transportistas, Navieras, Corredores de aduanas).
- **Configuración (Ajustes)**: Ajustes white-label. El administrador puede modificar el color principal del sistema, logo, membretes legales y términos y condiciones para inyectarlos masivamente en todos los PDFs salientes.

### 4.2. Portal del Cliente (Client Workspace)
- **Dashboard Resumen**: Resumen visual e inmediato del saldo de la cuenta, paquetes listos para retirar y atajos rápidos.
- **Mis Paquetes**: Cronología del envío y seguimiento histórico del paquete.
- **Mis Facturas**: Repositorio contable propio para visualizar histórico de pagos y descargar facturas en formato impreso/PDF.
- **Mi Perfil**: Visualización exclusiva de datos generados en backend (Ej. La dirección de casillero exacta a usar en Miami), preferencias y contacto de soporte de cuenta.

---

## 5. Casos de Uso Clave (User Flows)
1. **Flujo de Recepción (Bodega)**: El empleado administrativo (Miami) escanea 50 paquetes. El sistema asocia los Tracking Numbers a Clientes mediante la base de datos y envía el estatus "Recibido en Miami".
2. **Flujo C-to-C (Cotización a Cobro)**: Operaciones elabora una cotización y aprueba que el margen es sano. Al aprobarse, se transfiere automáticamente a "Operaciones Activas". Una vez culminado, desde "Facturas" se le cobra al cliente. PDF generado.
3. **Flujo de Modificación Global de Identidad**: El administrador accede a Configuración, cambia el Logo, define el color azul corporativo (#2F7BFF), y modifica los textos. De inmediato todo PDF generado saldrá con la nueva identidad de marca.

---

## 6. Requerimientos Técnicos

### 6.1. Stack de Tecnologías
- **Core Frontend**: React 18, Vite.
- **Enrutamiento**: React Router v7.
- **Estilos e Interfaces**: Tailwind CSS, CSS puro para micro-animaciones (Glassmorphism), Lucide React (Íconos).
- **Manejo de Datos, Tablas y Documentos**:
  - `jspdf` & `jspdf-autotable` (Para generación rápida de facturas en el cliente, evadiendo cobros extra de servidores).
  - Exportación de Data a Excel para BI local.
- **Gráficos e Indicadores**: Recharts.
- **Backend Arquitectura (Actualmente Supabase/PostgreSQL)**:
  - Row Level Security (RLS) policies strictas (El cliente 1 no puede ver datos del cliente 2).
  - Autenticación manejada.
- **Host**: Vercel (CD/CI).

### 6.2. Reglas de Negocio Estrictas
- Toda facturación requiere un perfil validado de cliente.
- Las cotizaciones con riesgo financiero inusual no deben impedir operar, pero deben arrojar ventanas modales de advertencia al administrador ("Margen de Ganancia Anormal").
- Todo diseño debe cumplir con reglas de diseño visual premium modernas e impactar positivamente al cliente. Nunca se empleará la paleta cruda del navegador.

---

## 7. Escalabilidad Futura (Roadmap)
- **Fase WhatsApp Bot Inteligente**: Desarrollo y conexión de Agente de IA para automatizar rastreos vía celular (WhatsApp Business API), evitando 60% de interacciones humanas y proveyendo updates predictivos de estatus de ruta.
- **Integración Pasarela de Cobro Directo**: Capacidad de pagar facturas desde el "Portal del Cliente" mediante Stripe, Yappy, Nequi u otras APIs locales.
- **App Móvil Nativa (React Native)**: Migración del portal responsivo a una app alojada en App Store/Play Store (Escaneo de códigos QR para abrir gabinetes automáticos `Lockers` inteligentes).

---
*Documento Generado: BoxExpress Product & Engineering Team.*
