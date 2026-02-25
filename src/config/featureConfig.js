/**
 * Plan presets — defines which features each tier unlocks.
 * The keys match the boolean columns in `company_features`.
 */
export const PLAN_PRESETS = {
    starter: {
        enable_providers: false,
        enable_documents: false,
        enable_branding: false,
        enable_client_portal: false,
        enable_billing: false,
        enable_integrations: false,
    },
    pro: {
        enable_providers: true,
        enable_documents: true,
        enable_branding: true,
        enable_client_portal: false,
        enable_billing: true,
        enable_integrations: false,
    },
    enterprise: {
        enable_providers: true,
        enable_documents: true,
        enable_branding: true,
        enable_client_portal: true,
        enable_billing: true,
        enable_integrations: true,
    },
};

/**
 * Human-readable labels shown in upgrade banners.
 */
export const FEATURE_LABELS = {
    enable_providers: { name: 'Proveedores', minPlan: 'Pro' },
    enable_documents: { name: 'Documentos PDF', minPlan: 'Pro' },
    enable_branding: { name: 'Branding Personalizado', minPlan: 'Pro' },
    enable_billing: { name: 'Facturación', minPlan: 'Pro' },
    enable_client_portal: { name: 'Portal de Clientes', minPlan: 'Enterprise' },
    enable_integrations: { name: 'Integraciones', minPlan: 'Enterprise' },
};

/**
 * Maps sidebar routes to the feature flag they require.
 * Routes NOT listed here are always visible (e.g. Dashboard, Paquetes).
 */
export const ROUTE_FEATURE_MAP = {
    '/app/providers': 'enable_providers',
    '/app/documents': 'enable_documents',
    '/app/invoices': 'enable_billing',
    '/app/reports': 'enable_billing',
};
