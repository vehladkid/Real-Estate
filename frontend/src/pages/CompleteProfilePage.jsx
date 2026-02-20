import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabaseClient';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';

const CompleteProfilePage = () => {
    const { user, refreshProfile } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const redirectTo = searchParams.get('redirect') || '/';

    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!phone.trim()) {
            toast.error('Phone number is required');
            return;
        }

        setLoading(true);

        const { error } = await supabase
            .from('profiles')
            .upsert({
                id: user.id,
                full_name: fullName.trim(),
                phone: phone.trim(),
            });

        if (error) {
            toast.error('Failed to save profile', { description: error.message });
            setLoading(false);
            return;
        }

        await refreshProfile();
        toast.success('Profile completed!');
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
                        Complete Your Profile
                    </h1>
                    <p className="font-sans text-luxury-charcoal/50 text-sm mb-8">
                        We need a few more details before you can book consultations and visits
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                                Full Name
                            </label>
                            <Input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Your full name"
                                required
                                className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                                Phone Number *
                            </label>
                            <Input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+91 98765-43210"
                                required
                                className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                            />
                            <p className="font-sans text-luxury-charcoal/30 text-[11px]">
                                Required for booking confirmations
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-luxury-charcoal text-white text-[12px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-charcoal-light transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Saving...' : 'Complete Profile'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CompleteProfilePage;
