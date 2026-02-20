import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';
import ResendVerificationButton from '../components/ResendVerificationButton';

const RegisterPage = () => {
    const { signUp } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        const { data, error } = await signUp(email, password);

        if (error) {
            // Handle specific error cases
            if (error.message?.includes('already registered')) {
                toast.error('This email is already registered', {
                    description: 'Try logging in or use a different email.',
                });
            } else if (error.message?.includes('valid email')) {
                toast.error('Invalid email format', {
                    description: 'Please enter a valid email address.',
                });
            } else if (error.message?.includes('password')) {
                toast.error('Password too weak', {
                    description: 'Use at least 6 characters with a mix of letters and numbers.',
                });
            } else {
                toast.error('Registration failed', { description: error.message });
            }
            setLoading(false);
            return;
        }

        // Check for duplicate email (Supabase returns user with empty identities)
        if (data?.user?.identities?.length === 0) {
            toast.error('This email is already registered', {
                description: 'Try logging in instead.',
            });
            setLoading(false);
            return;
        }

        setSuccess(true);
    };

    if (success) {
        return (
            <div className="min-h-screen bg-luxury-cream flex items-center justify-center px-6 py-20">
                <div className="max-w-md w-full">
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

                    <div className="bg-luxury-white border border-luxury-cream-dark p-8 sm:p-10 text-center">
                        <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-luxury-gold">
                                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h2 className="font-serif text-2xl font-light text-luxury-charcoal mb-3">
                            Check Your Email
                        </h2>
                        <p className="font-sans text-luxury-charcoal/50 text-sm leading-relaxed mb-2">
                            We've sent a verification link to <strong className="text-luxury-charcoal">{email}</strong>.
                        </p>
                        <p className="font-sans text-luxury-charcoal/40 text-xs leading-relaxed mb-6">
                            Please also check your <strong>spam</strong> and <strong>promotions</strong> folders.
                        </p>

                        {/* Resend button */}
                        <div className="mb-6">
                            <ResendVerificationButton email={email} />
                        </div>

                        <Link
                            to="/login"
                            className="inline-flex items-center px-8 py-3 bg-luxury-charcoal text-white text-[12px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-charcoal-light transition-all duration-500"
                        >
                            Go to Login
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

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
                        Create Account
                    </h1>
                    <p className="font-sans text-luxury-charcoal/50 text-sm mb-8">
                        Join Premium 777 Realtors for exclusive access
                    </p>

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

                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                                Confirm Password
                            </label>
                            <Input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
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
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-luxury-cream-dark text-center">
                        <p className="font-sans text-luxury-charcoal/40 text-sm">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-luxury-gold hover:text-luxury-gold-dark font-medium transition-colors"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
