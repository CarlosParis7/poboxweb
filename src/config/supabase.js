import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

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
