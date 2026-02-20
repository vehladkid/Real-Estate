import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ResendVerificationButton from './ResendVerificationButton';

const ProtectedRoute = ({ children }) => {
    const { user, profile, loading } = useAuth();
    const location = useLocation();

    // Block render while loading to prevent redirect flicker
    if (loading) {
        return (
            <div className="min-h-screen bg-luxury-cream flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-2 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="font-sans text-luxury-charcoal/50 text-sm">Loading...</p>
                </div>
            </div>
        );
    }

    // Not logged in → redirect to login
    if (!user) {
        return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
    }

    // Email not verified
    if (!user.email_confirmed_at) {
        return (
            <div className="min-h-screen bg-luxury-cream flex items-center justify-center px-6">
                <div className="max-w-md w-full bg-luxury-white border border-luxury-cream-dark p-10 text-center">
                    <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-luxury-gold">
                            <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h2 className="font-serif text-2xl font-light text-luxury-charcoal mb-3">
                        Email Verification Required
                    </h2>
                    <p className="font-sans text-luxury-charcoal/50 text-sm leading-relaxed mb-2">
                        Please check your inbox and verify your email address before continuing.
                    </p>
                    <p className="font-sans text-luxury-charcoal/40 text-xs leading-relaxed mb-6">
                        Also check your <strong>spam</strong> and <strong>promotions</strong> folders.
                    </p>
                    <div className="mb-4">
                        <ResendVerificationButton email={user.email} />
                    </div>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="inline-flex items-center px-8 py-3 bg-luxury-charcoal text-white text-[12px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-charcoal-light transition-all duration-500"
                    >
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    // Profile incomplete (no phone)
    if (!profile || !profile.phone) {
        return <Navigate to={`/complete-profile?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
    }

    return children;
};

export default ProtectedRoute;
