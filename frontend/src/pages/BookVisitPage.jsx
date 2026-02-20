import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabaseClient';
import { featuredProperties } from '../data/mockData';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import { Calendar, MapPin, StickyNote } from 'lucide-react';

const BookVisitPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const propertyId = searchParams.get('propertyId');

    // Find property details for display
    const property = featuredProperties.find(
        (p) => String(p.id) === propertyId
    );

    const [preferredDate, setPreferredDate] = useState('');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase
            .from('property_visits')
            .insert({
                user_id: user.id,
                property_id: propertyId,
                preferred_date: preferredDate,
                notes: notes.trim() || null,
            });

        if (error) {
            toast.error('Booking failed', { description: error.message });
            setLoading(false);
            return;
        }

        toast.success('Site visit booked!', {
            description: 'Our team will confirm your visit shortly.',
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
                        Book a Site Visit
                    </h1>

                    {/* Property info card */}
                    {property && (
                        <div className="mt-4 mb-8 p-4 bg-luxury-cream border border-luxury-cream-dark">
                            <span className="text-luxury-gold text-[10px] font-sans font-semibold tracking-luxury-wide uppercase">
                                {property.type} · {property.category}
                            </span>
                            <h3 className="font-serif text-lg font-light text-luxury-charcoal mt-1">
                                {property.title}
                            </h3>
                            <div className="flex items-center text-luxury-charcoal/50 font-sans text-xs mt-1">
                                <MapPin size={12} className="mr-1 text-luxury-gold" />
                                {property.location}
                            </div>
                            <span className="font-serif text-xl font-light text-luxury-charcoal mt-2 block">
                                ₹{property.price}
                            </span>
                        </div>
                    )}

                    {!property && (
                        <p className="font-sans text-luxury-charcoal/50 text-sm mb-8">
                            Schedule a private visit to view this property
                        </p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase flex items-center gap-2">
                                <Calendar size={12} />
                                Preferred Visit Date *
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
                                <StickyNote size={12} />
                                Notes (Optional)
                            </label>
                            <Textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Any specific areas of interest, preferred time..."
                                rows={4}
                                className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm resize-none rounded-none"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 py-3.5 bg-luxury-charcoal text-white text-[12px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-charcoal-light transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Booking...' : 'Confirm Visit'}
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

export default BookVisitPage;
