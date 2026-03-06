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
        // 1. Check existing session on mount
        supabase.auth.getSession().then(({ data: { session } }) => {
            const authUser = session?.user ?? null;
            setUser(authUser);
            fetchProfile(authUser).finally(() => setLoading(false));
        });

        // 2. Subscribe to future auth events (login, logout, token refresh)
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                const authUser = session?.user ?? null;
                setUser(authUser);
                await fetchProfile(authUser);
            }
        );

        return () => subscription.unsubscribe();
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

    return (
        <AuthContext.Provider value={{ user, profile, role, loading, signIn, signOut }}>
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
