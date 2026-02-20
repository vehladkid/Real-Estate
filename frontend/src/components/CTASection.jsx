import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import ROICalculator from './ROICalculator';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CTASection = () => {
  const sectionRef = useScrollReveal();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative py-32 sm:py-40 bg-luxury-charcoal overflow-hidden">
      {/* Background image with parallax-like feel */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/designer-suite.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-luxury-charcoal/70" />
      </div>

      <div ref={sectionRef} className="lux-reveal relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {/* Dramatic single-line CTA */}
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[1.1] mb-6">
          Ready to Find Your
          <br />
          <span className="text-luxury-gold italic">Dream Property</span>?
        </h2>

        <p className="font-sans text-white/40 text-sm sm:text-base max-w-lg mx-auto mb-12 leading-relaxed">
          Let our experts guide you to the perfect luxury property in Delhi NCR
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-10 py-3.5 bg-luxury-gold text-luxury-charcoal text-[12px] font-sans font-semibold tracking-luxury uppercase rounded-full hover:bg-luxury-gold-light transition-all duration-500 shadow-lg shadow-luxury-gold/20"
          >
            Get Started
            <ArrowUp size={16} />
          </button>

          <ROICalculator />

          <button
            onClick={() => navigate('/book-consultation')}
            className="inline-flex items-center px-10 py-3.5 border border-white/30 text-white text-[12px] font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-500"
          >
            Schedule Consultation
          </button>
        </div>

        {/* Trust indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/10 max-w-2xl mx-auto">
          {[
            { value: '500+', label: 'Properties' },
            { value: '2,000+', label: 'Clients' },
            { value: '15+', label: 'Years' },
            { value: '99%', label: 'Satisfaction' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <span className="font-serif text-2xl sm:text-3xl font-light text-luxury-gold block">
                {item.value}
              </span>
              <span className="font-sans text-[10px] tracking-luxury uppercase text-white/30 mt-1 block">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
