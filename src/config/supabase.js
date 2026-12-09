import { createClient } from '@supabase/supabase-js';

// Valores por defecto: proyecto "boxexpress". La anon key es pública por diseño
// (viaja al navegador igual); los datos los protege la RLS de supabase/schema.sql.
// Las variables VITE_* de Vercel o .env, si existen, tienen prioridad.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://ymexpgveqblfbmouojhl.supabase.co';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ||
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZXhwZ3ZlcWJsZmJtb3VvamhsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0OTM5NTEsImV4cCI6MjExMjA2OTk1MX0.vtSxCS6AshFjFA41I8ExDjWjZNyyaYu_7PITLnZT5D4';

// Flag the rest of the app can read to know whether real auth/data is available.
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

if (!isSupabaseConfigured) {
    // Don't crash the whole app (and blank the public landing) just because
    // local env vars are missing. Warn loudly instead.
    console.warn(
        '[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set. ' +
        'Auth and data features are disabled. Copy .env.example to .env to enable them.'
    );
}

// Leído antes de createClient(), que limpia el hash de la URL al procesar el enlace.
export const isRecoveryLink = window.location.hash.includes('type=recovery');

// Fall back to harmless placeholder values so createClient() doesn't throw at import time.
// Any real network call will simply fail gracefully (handled by the data layer / AuthContext).
export const supabase = createClient(
    SUPABASE_URL || 'https://placeholder.supabase.co',
    SUPABASE_ANON_KEY || 'public-anon-key-placeholder'
);
