import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch profile from Supabase
    const fetchProfile = async (userId) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error && error.code !== 'PGRST116') {
                console.error('[Auth] Profile fetch error:', error);
            }
            setProfile(data || null);
        } catch (err) {
            console.error('[Auth] Profile fetch exception:', err);
            setProfile(null);
        }
    };

    // Initialize session
    useEffect(() => {
        const initSession = async () => {
            try {
                const { data: { session: currentSession } } = await supabase.auth.getSession();

                if (process.env.NODE_ENV === 'development') {
                    console.log('[Auth] Initial session:', currentSession ? 'active' : 'none');
                    if (currentSession?.user) {
                        console.log('[Auth] User:', currentSession.user.email);
                        console.log('[Auth] Email confirmed:', currentSession.user.email_confirmed_at || 'NOT VERIFIED');
                    }
                }

                setSession(currentSession);
                setUser(currentSession?.user ?? null);
                if (currentSession?.user) {
                    await fetchProfile(currentSession.user.id);
                }
            } catch (err) {
                console.error('[Auth] Session init error:', err);
            } finally {
                setLoading(false);
            }
        };

        initSession();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, newSession) => {
                if (process.env.NODE_ENV === 'development') {
                    console.log('[Auth] State change:', event, newSession?.user?.email || 'no user');
                }

                setSession(newSession);
                setUser(newSession?.user ?? null);

                if (newSession?.user) {
                    await fetchProfile(newSession.user.id);
                } else {
                    setProfile(null);
                }

                if (event === 'SIGNED_OUT') {
                    setProfile(null);
                }
            }
        );

        return () => subscription.unsubscribe();
    }, []);

    // Auth methods
    const signUp = async (email, password) => {
        if (process.env.NODE_ENV === 'development') {
            console.log('[Auth] Signup attempt for:', email);
        }

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: window.location.origin + '/login',
            },
        });

        if (process.env.NODE_ENV === 'development') {
            if (error) {
                console.error('[Auth] Signup error:', error);
            } else {
                console.log('[Auth] Signup response:', {
                    userId: data?.user?.id,
                    email: data?.user?.email,
                    emailConfirmed: data?.user?.email_confirmed_at || 'NOT YET',
                    identities: data?.user?.identities?.length || 0,
                });
                // If identities is empty, the email is already registered
                if (data?.user?.identities?.length === 0) {
                    console.warn('[Auth] Email already registered (empty identities array)');
                }
            }
        }

        return { data, error };
    };

    const signIn = async (email, password) => {
        if (process.env.NODE_ENV === 'development') {
            console.log('[Auth] Login attempt for:', email);
        }

        const { data, error } = await supabase.auth.signInWithPassword({ email, password });

        if (process.env.NODE_ENV === 'development') {
            if (error) {
                console.error('[Auth] Login error:', error);
            } else {
                console.log('[Auth] Login response:', {
                    userId: data?.user?.id,
                    email: data?.user?.email,
                    emailConfirmed: data?.user?.email_confirmed_at || 'NOT VERIFIED',
                    session: data?.session ? 'active' : 'none',
                });
            }
        }

        return { data, error };
    };

    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (!error) {
            setUser(null);
            setSession(null);
            setProfile(null);
        }
        return { error };
    };

    const refreshProfile = async () => {
        if (user) {
            await fetchProfile(user.id);
        }
    };

    const value = {
        user,
        session,
        profile,
        loading,
        signUp,
        signIn,
        signOut,
        refreshProfile,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
