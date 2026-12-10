import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../config/supabase';

const AuthContext = createContext(null);

/**
 * AuthProvider — wraps the entire app.
 * Listens to Supabase auth state changes, fetches account profile + role,
 * and exposes { user, profile, role, loading, signIn, signOut } to all children.
 */
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);       // Supabase auth user object
    const [profile, setProfile] = useState(null);  // Row from public.users table
    const [role, setRole] = useState(null);        // 'admin' | 'client'
    const [loading, setLoading] = useState(true);  // True while checking initial session

    // ── Fetch profile from public.users once we have an auth user ──
    const fetchProfile = async (authUser) => {
        if (!authUser) {
            setProfile(null);
            setRole(null);
            return;
        }

        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', authUser.id)
            .single();

        if (error) {
            // Nunca inferir el rol: sin perfil = cliente sin acceso a datos (la RLS manda).
            console.warn('AuthContext → fetchProfile error:', error.message);
            setProfile({ name: authUser.email });
            setRole('client');
            return;
        }

        setProfile(data);
        setRole(data.role || 'client');
    };

    // ── Listen to auth state changes ──
    // INITIAL_SESSION llega al suscribirse (sesión guardada o null). No se puede
    // await una consulta de Supabase dentro del callback: bloquea el lock de auth
    // (getSession/consultas se quedan colgadas al recargar). Por eso se difiere.
    useEffect(() => {
        let active = true;
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            const authUser = session?.user ?? null;
            if (event === 'TOKEN_REFRESHED') return setUser(authUser);
            setTimeout(async () => {
                if (!active) return;
                setUser(authUser);
                await fetchProfile(authUser);
                if (active) setLoading(false);
            }, 0);
        });
        return () => {
            active = false;
            subscription.unsubscribe();
        };
    }, []);

    // ── Sign in with email + password ──
    const signIn = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data;
    };

    // ── Sign out ──
    const signOut = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setProfile(null);
        setRole(null);
    };

    // Tras cambiar datos del perfil (p. ej. el WhatsApp).
    const reloadProfile = () => fetchProfile(user);

    return (
        <AuthContext.Provider value={{ user, profile, role, loading, signIn, signOut, reloadProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * Hook to consume the auth context.
 * @returns {{ user, profile, role, loading, signIn, signOut }}
 */
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
    return ctx;
};
