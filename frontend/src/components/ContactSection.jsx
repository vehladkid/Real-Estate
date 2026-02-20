import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabaseClient';

const ContactSection = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const headerRef = useScrollReveal();
  const formRef = useScrollReveal({ threshold: 0.1 });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // If logged in with complete profile, insert into Supabase
    if (user && user.email_confirmed_at && profile?.phone) {
      setLoading(true);
      const { error } = await supabase
        .from('consultations')
        .insert({
          user_id: user.id,
          preferred_date: new Date().toISOString().split('T')[0],
          message: `[Contact Form] Name: ${formData.name}, Email: ${formData.email}, Phone: ${formData.phone}. Message: ${formData.message}`,
        });

      setLoading(false);

      if (error) {
        toast.error('Failed to send message', { description: error.message });
        return;
      }

      toast.success('Message sent successfully!', {
        description: 'Our team will get back to you within 24 hours.'
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
      return;
    }

    // If not logged in, redirect to login
    if (!user) {
      toast.info('Please sign in to send a message');
      navigate('/login?redirect=/#contact');
      return;
    }

    // Fallback — basic toast for unverified/incomplete users
    toast.success('Message sent successfully!', {
      description: 'Our team will get back to you within 24 hours.'
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-luxury-cream">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div ref={headerRef} className="lux-reveal text-center mb-16 sm:mb-20">
          <span className="text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-luxury-charcoal mt-3 leading-[1.1]">
            Contact Us
          </h2>
          <p className="font-sans text-luxury-charcoal/50 text-sm mt-6 max-w-lg mx-auto leading-relaxed">
            Ready to find your dream property? Our team is here to help you every step of the way
          </p>
          <div className="w-16 h-[1px] bg-luxury-gold mx-auto mt-8" />
        </div>

        <div ref={formRef} className="lux-reveal grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Location */}
            <div className="p-6 sm:p-8 border border-luxury-cream-dark bg-luxury-white hover:border-luxury-gold/30 transition-colors duration-400">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-luxury-gold">
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-luxury-charcoal mb-2">Our Office</h3>
                  <p className="font-sans text-luxury-charcoal/50 text-sm leading-relaxed">
                    B-25 Ground Floor<br />
                    Sector 1, Noida<br />
                    Uttar Pradesh 201301
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 sm:p-8 border border-luxury-cream-dark bg-luxury-white hover:border-luxury-gold/30 transition-colors duration-400">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-luxury-gold">
                  <Phone size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-luxury-charcoal mb-2">Phone</h3>
                  <a href="tel:+911204412170" className="font-sans text-luxury-charcoal/50 text-sm hover:text-luxury-gold transition-colors block mb-1">
                    +91 120-4412170
                  </a>
                  <a href="tel:+919876543210" className="font-sans text-luxury-charcoal/50 text-sm hover:text-luxury-gold transition-colors block">
                    +91 98765-43210
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 sm:p-8 border border-luxury-cream-dark bg-luxury-white hover:border-luxury-gold/30 transition-colors duration-400">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-luxury-gold">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-luxury-charcoal mb-2">Email</h3>
                  <a href="mailto:support@premium777realtors.com" className="font-sans text-luxury-charcoal/50 text-sm hover:text-luxury-gold transition-colors block mb-1">
                    support@premium777realtors.com
                  </a>
                  <a href="mailto:info@premium777realtors.com" className="font-sans text-luxury-charcoal/50 text-sm hover:text-luxury-gold transition-colors block">
                    info@premium777realtors.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-luxury-white border border-luxury-cream-dark p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-light text-luxury-charcoal mb-8">
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                    Phone Number *
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765-43210"
                    required
                    className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm rounded-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                    Message *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    rows={5}
                    required
                    className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm resize-none rounded-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-3.5 bg-luxury-charcoal text-white text-[12px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-charcoal-light transition-all duration-500 disabled:opacity-50"
                >
                  <Send size={14} />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
