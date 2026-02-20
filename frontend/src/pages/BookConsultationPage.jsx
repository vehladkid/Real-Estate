import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabaseClient';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import { Calendar, MessageSquare } from 'lucide-react';

const BookConsultationPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [preferredDate, setPreferredDate] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase
            .from('consultations')
            .insert({
                user_id: user.id,
                preferred_date: preferredDate,
                message: message.trim() || null,
            });

        if (error) {
            toast.error('Booking failed', { description: error.message });
            setLoading(false);
            return;
        }

        toast.success('Consultation booked!', {
            description: 'Our team will contact you to confirm your appointment.',
        });
        navigate('/', { replace: true });
    };

    return (
        <div className="min-h-screen bg-luxury-cream flex items-center justify-center px-6 py-20">
            <div className="max-w-lg w-full">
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
                        Book a Consultation
                    </h1>
                    <p className="font-sans text-luxury-charcoal/50 text-sm mb-8">
                        Schedule a private consultation with our luxury real estate experts
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase flex items-center gap-2">
                                <Calendar size={12} />
                                Preferred Date *
                            </label>
                            <Input
                                type="date"
                                value={preferredDate}
                                onChange={(e) => setPreferredDate(e.target.value)}
                                required
                                min={new Date().toISOString().split('T')[0]}
                                className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase flex items-center gap-2">
                                <MessageSquare size={12} />
                                Message (Optional)
                            </label>
                            <Textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tell us about your requirements, budget, preferred locations..."
                                rows={5}
                                className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm resize-none rounded-none"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 py-3.5 bg-luxury-charcoal text-white text-[12px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-charcoal-light transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Booking...' : 'Confirm Booking'}
                            </button>
                            <Link
                                to="/"
                                className="flex-1 py-3.5 border border-luxury-cream-dark text-luxury-charcoal text-[12px] font-sans font-medium tracking-luxury uppercase text-center hover:bg-luxury-cream transition-all duration-500"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookConsultationPage;
