import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';
import ResendVerificationButton from '../components/ResendVerificationButton';

const LoginPage = () => {
    const { signIn } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const redirectTo = searchParams.get('redirect') || '/';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showVerificationNotice, setShowVerificationNotice] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setShowVerificationNotice(false);

        const { data, error } = await signIn(email, password);

        if (error) {
            // Detect email not confirmed error
            const msg = error.message?.toLowerCase() || '';
            if (msg.includes('email not confirmed') || msg.includes('not confirmed')) {
                setShowVerificationNotice(true);
                toast.error('Email not verified', {
                    description: 'Please verify your email before logging in. Check spam/promotions.',
                });
            } else if (msg.includes('invalid login credentials') || msg.includes('invalid')) {
                toast.error('Invalid credentials', {
                    description: 'Please check your email and password.',
                });
            } else if (msg.includes('network') || msg.includes('fetch')) {
                toast.error('Network error', {
                    description: 'Please check your internet connection and try again.',
                });
            } else {
                toast.error('Login failed', { description: error.message });
            }
            setLoading(false);
            return;
        }

        // Check if email is verified after successful login
        if (data?.user && !data.user.email_confirmed_at) {
            setShowVerificationNotice(true);
            toast.warning('Email not yet verified', {
                description: 'Please check your inbox for the verification link.',
            });
            setLoading(false);
            return;
        }

        toast.success('Welcome back!');
        navigate(redirectTo, { replace: true });
    };

    return (
        <div className="min-h-screen bg-luxury-cream flex items-center justify-center px-6 py-20">
            <div className="max-w-md w-full">
                {/* Logo */}
                <div className="text-center mb-10">
                    <Link to="/" className="inline-block">
                        <span className="font-serif text-3xl font-light tracking-luxury-wide text-luxury-charcoal">
                            PREMIUM
                        </span>
                        <span className="font-serif text-3xl font-light text-luxury-gold ml-2">
                            777
                        </span>
                    </Link>
                </div>

                <div className="bg-luxury-white border border-luxury-cream-dark p-8 sm:p-10">
                    <h1 className="font-serif text-3xl font-light text-luxury-charcoal mb-2">
                        Welcome Back
                    </h1>
                    <p className="font-sans text-luxury-charcoal/50 text-sm mb-8">
                        Sign in to access your account
                    </p>

                    {/* Verification Notice */}
                    {showVerificationNotice && (
                        <div className="mb-6 p-4 bg-luxury-gold/5 border border-luxury-gold/20">
                            <p className="font-sans text-luxury-charcoal/70 text-sm mb-1 font-medium">
                                Email verification required
                            </p>
                            <p className="font-sans text-luxury-charcoal/40 text-xs leading-relaxed mb-3">
                                Please verify your email before logging in. Check your <strong>inbox</strong>, <strong>spam</strong>, and <strong>promotions</strong> folders.
                            </p>
                            <ResendVerificationButton email={email} />
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                                Email Address
                            </label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                required
                                className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                                Password
                            </label>
                            <Input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                minLength={6}
                                className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-luxury-charcoal text-white text-[12px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-charcoal-light transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-luxury-cream-dark text-center">
                        <p className="font-sans text-luxury-charcoal/40 text-sm">
                            Don't have an account?{' '}
                            <Link
                                to="/register"
                                className="text-luxury-gold hover:text-luxury-gold-dark font-medium transition-colors"
                            >
                                Create Account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
