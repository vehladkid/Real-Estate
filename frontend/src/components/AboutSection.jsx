import React from 'react';
import { Building, Users, Clock, Award } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const stats = [
  { icon: Building, value: '500+', label: 'Properties Listed' },
  { icon: Users, value: '2,000+', label: 'Happy Clients' },
  { icon: Clock, value: '15+', label: 'Years Experience' },
  { icon: Award, value: '₹5,000 Cr+', label: 'Worth Managed' },
];

const AboutSection = () => {
  const headerRef = useScrollReveal();
  const imageRef = useScrollReveal({ threshold: 0.15 });
  const contentRef = useScrollReveal({ threshold: 0.15 });

  return (
    <section id="about" className="py-24 sm:py-32 bg-luxury-cream relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">

        {/* Asymmetric Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Image Column — spans 7 cols */}
          <div ref={imageRef} className="lux-reveal lg:col-span-7 relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <img
                src="/images/luxury-interior.jpg"
                alt="Luxury living room interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating stat accent */}
            <div className="absolute -bottom-6 -right-4 sm:right-8 bg-luxury-charcoal text-white p-6 sm:p-8 rounded-sm shadow-2xl max-w-[200px]">
              <span className="font-serif text-4xl sm:text-5xl font-light text-luxury-gold block">15+</span>
              <span className="font-sans text-[11px] tracking-luxury uppercase text-white/60 mt-2 block">
                Years of Excellence
              </span>
            </div>
          </div>

          {/* Content Column — spans 5 cols */}
          <div ref={contentRef} className="lux-reveal lg:col-span-5">
            <span className="text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase">
              Our Legacy
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-luxury-charcoal mt-3 leading-[1.1] mb-8">
              A Heritage of
              <br />
              <span className="italic text-luxury-gold">Excellence</span>
            </h2>

            <div className="space-y-6 font-sans text-luxury-charcoal/60 text-[15px] leading-relaxed">
              <p>
                For over fifteen years, Premium 777 Realtors has been the definitive
                name in luxury real estate across Delhi NCR. We don't just sell properties —
                we curate lifestyles.
              </p>
              <p>
                Our deep market expertise, combined with an unwavering commitment to
                discretion and personalized service, has earned the trust of India's most
                discerning buyers and investors.
              </p>
            </div>

            {/* Refined separator */}
            <div className="w-16 h-[1px] bg-luxury-gold my-10" />

            {/* Key Features */}
            <div className="space-y-4">
              {['Exclusive Off-Market Listings', 'White Glove Concierge Service', 'Investment Portfolio Advisory'].map(
                (feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-luxury-gold rounded-full flex-shrink-0" />
                    <span className="font-sans text-luxury-charcoal text-sm">
                      {feature}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-luxury-cream-dark mt-24">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div key={stat.label} className="bg-luxury-cream p-8 sm:p-10 text-center group">
                <IconComponent
                  size={24}
                  strokeWidth={1.5}
                  className="mx-auto mb-4 text-luxury-gold"
                />
                <span className="font-serif text-3xl sm:text-4xl font-light text-luxury-charcoal block">
                  {stat.value}
                </span>
                <span className="font-sans text-[11px] tracking-luxury uppercase text-luxury-charcoal/40 mt-2 block">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
