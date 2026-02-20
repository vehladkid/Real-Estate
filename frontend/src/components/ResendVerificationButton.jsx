import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { toast } from 'sonner';
import { RefreshCw } from 'lucide-react';

const ResendVerificationButton = ({ email }) => {
    const [loading, setLoading] = useState(false);
    const [cooldown, setCooldown] = useState(0);

    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setInterval(() => {
            setCooldown((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [cooldown]);

    const handleResend = async () => {
        if (!email || cooldown > 0) return;

        setLoading(true);
        const { error } = await supabase.auth.resend({
            type: 'signup',
            email,
            options: {
                emailRedirectTo: window.location.origin + '/login',
            },
        });
        setLoading(false);

        if (error) {
            toast.error('Failed to resend', { description: error.message });
            return;
        }

        toast.success('Verification email sent!', {
            description: 'Check your inbox and spam/promotions folder.',
        });
        setCooldown(30);
    };

    return (
        <button
            onClick={handleResend}
            disabled={loading || cooldown > 0}
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-luxury-gold/40 text-luxury-gold text-[11px] font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-luxury-gold/10 transition-all duration-500 disabled:opacity-40 disabled:cursor-not-allowed"
        >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            {cooldown > 0
                ? `Resend in ${cooldown}s`
                : loading
                    ? 'Sending...'
                    : 'Resend Verification Email'
            }
        </button>
    );
};

export default ResendVerificationButton;
