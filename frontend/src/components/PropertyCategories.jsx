import React from 'react';
import { featuredProperties } from '../data/mockData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PropertyCategories = () => {
  const sectionRef = useScrollReveal({ threshold: 0.1 });

  // Use the first featured property for the signature showcase
  const signatureProperty = featuredProperties.find(p => p.featured) || featuredProperties[0];

  return (
    <section className="relative py-6 sm:py-10 bg-luxury-white overflow-hidden">
      {/* Section Label */}
      <div ref={sectionRef} className="lux-reveal max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 mb-8 sm:mb-12">
        <span className="text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase">
          Signature Collection
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-luxury-charcoal mt-3 leading-[1.1]">
          Signature Properties
        </h2>
      </div>

      {/* Full-width Cinematic Showcase */}
      <div className="relative w-full">
        <div className="relative aspect-[16/7] sm:aspect-[21/9] w-full overflow-hidden">
          <img
            src={signatureProperty.image}
            alt={signatureProperty.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Cinematic gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-charcoal/80 via-luxury-charcoal/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/60 via-transparent to-transparent" />

          {/* Content overlay */}
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-[1400px] mx-auto w-full px-6 sm:px-8 lg:px-12 pb-10 sm:pb-16">
              <div className="max-w-xl">
                <span className="inline-block text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase mb-3">
                  {signatureProperty.status} · {signatureProperty.type}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-4">
                  {signatureProperty.title}
                </h3>
                <p className="text-white/60 font-sans text-sm mb-4">
                  {signatureProperty.location}
                </p>

                {/* Property specs */}
                <div className="flex items-center gap-6 mb-6">
                  {signatureProperty.bedrooms && (
                    <span className="text-white/80 font-sans text-sm">
                      {signatureProperty.bedrooms} Bedrooms
                    </span>
                  )}
                  <span className="text-white/40">·</span>
                  <span className="text-white/80 font-sans text-sm">
                    {signatureProperty.bathrooms} Bathrooms
                  </span>
                  <span className="text-white/40">·</span>
                  <span className="text-white/80 font-sans text-sm">
                    {signatureProperty.area}
                  </span>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center gap-6">
                  <span className="font-serif text-3xl sm:text-4xl font-light text-luxury-gold">
                    ₹{signatureProperty.price}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center px-6 py-2.5 border border-white/30 text-white text-[11px] font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-500"
                  >
                    Inquire Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyCategories;
