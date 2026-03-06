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
            console.warn('AuthContext → fetchProfile error:', error.message);
            // Fallback: derive role from email for demo resilience
            const fallbackRole = authUser.email?.includes('admin') ? 'admin' : 'client';
            setProfile({ name: authUser.email, role: fallbackRole });
            setRole(fallbackRole);
            return;
        }

        setProfile(data);
        setRole(data.role || 'client');
    };

    // ── Listen to auth state changes ──
    useEffect(() => {
        let didResolve = false;

        // Safety timeout: if Supabase takes > 5s, stop loading anyway
        const timeout = setTimeout(() => {
            if (!didResolve) {
                console.warn('AuthContext → session check timed out, proceeding as unauthenticated');
                didResolve = true;
                setLoading(false);
            }
        }, 5000);

        // 1. Check existing session on mount
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (didResolve) return; // timeout already fired
            didResolve = true;
            clearTimeout(timeout);
            const authUser = session?.user ?? null;
            setUser(authUser);
            fetchProfile(authUser).finally(() => setLoading(false));
        }).catch(() => {
            if (!didResolve) {
                didResolve = true;
                clearTimeout(timeout);
                setLoading(false);
            }
        });

        // 2. Subscribe to future auth events (login, logout, token refresh)
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                const authUser = session?.user ?? null;
                setUser(authUser);
                await fetchProfile(authUser);
            }
        );

        return () => {
            clearTimeout(timeout);
            subscription.unsubscribe();
        };
    }, []);

    // ── Sign in with email + password ──
    const signIn = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data;
    };

    // ── Demo sign in (no Supabase needed) ──
    const signInDemo = (demoRole) => {
        const demoUser = {
            id: `demo-${demoRole}`,
            email: demoRole === 'admin' ? 'admin@boxexpress.com' : 'cliente@boxexpress.com',
        };
        const demoProfile = {
            id: demoUser.id,
            name: demoRole === 'admin' ? 'Admin BoxExpress' : 'Cliente Demo',
            email: demoUser.email,
            role: demoRole,
            casillero: 'BEX-1001',
            phone: '+507 6987-1234',
        };
        setUser(demoUser);
        setProfile(demoProfile);
        setRole(demoRole);
        setLoading(false);
    };

    // ── Sign out ──
    const signOut = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setProfile(null);
        setRole(null);
    };

    return (
        <AuthContext.Provider value={{ user, profile, role, loading, signIn, signInDemo, signOut }}>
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
