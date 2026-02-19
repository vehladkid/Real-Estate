import React from 'react';
import { Search, Home, TrendingUp, Shield, Camera, FileText } from 'lucide-react';
import { services } from '../data/mockData';
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';

const iconMap = {
  'Search': Search,
  'Home': Home,
  'TrendingUp': TrendingUp,
  'Shield': Shield,
  'Camera': Camera,
  'FileText': FileText
};

const ServicesSection = () => {
  const headerRef = useScrollReveal();
  const gridRef = useStaggerReveal();

  return (
    <section id="services" className="py-24 sm:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(201,169,110,0.15) 0%, transparent 50%)'
        }} />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="lux-reveal text-center mb-16 sm:mb-20">
          <span className="text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase">
            Our Expertise
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-white mt-3 leading-[1.1]">
            Bespoke Services
          </h2>
          <p className="font-sans text-white/40 text-sm mt-6 max-w-lg mx-auto leading-relaxed">
            Comprehensive real estate services tailored to exceed your expectations
          </p>
          <div className="w-16 h-[1px] bg-luxury-gold mx-auto mt-8" />
        </div>

        {/* Services Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 lux-stagger">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="lux-reveal group p-10 sm:p-12 bg-luxury-charcoal hover:bg-luxury-charcoal-light transition-colors duration-500 cursor-pointer"
              >
                {/* Icon */}
                {IconComponent && (
                  <div className="mb-6 text-luxury-gold group-hover:text-luxury-gold-light transition-colors duration-400">
                    <IconComponent size={28} strokeWidth={1.5} />
                  </div>
                )}

                {/* Title */}
                <h3 className="font-serif text-xl sm:text-2xl font-light text-white mb-4 leading-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-400">
                  {service.description}
                </p>

                {/* Gold accent line */}
                <div className="mt-8 w-0 h-[1px] bg-luxury-gold group-hover:w-12 transition-all duration-600" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
