import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/mockData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useScrollReveal();

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="py-24 sm:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Subtle radial accent */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.2) 0%, transparent 70%)' }}
        />
      </div>

      <div ref={sectionRef} className="lux-reveal relative max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {/* Label */}
        <span className="text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase">
          Client Testimonials
        </span>

        {/* Quote icon */}
        <div className="mt-8 mb-10">
          <Quote size={40} strokeWidth={1} className="mx-auto text-luxury-gold/30" />
        </div>

        {/* Quote text */}
        <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white/90 italic leading-relaxed mb-10 min-h-[120px] transition-opacity duration-500">
          "{activeTestimonial.review}"
        </blockquote>

        {/* Rating — subtle gold dots */}
        <div className="flex justify-center gap-1.5 mb-6">
          {[...Array(activeTestimonial.rating)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-luxury-gold rounded-full" />
          ))}
        </div>

        {/* Client Info */}
        <div className="mb-12">
          <p className="font-sans text-white font-medium text-sm tracking-wide">
            {activeTestimonial.name}
          </p>
          <p className="font-sans text-white/40 text-[12px] mt-1">
            {activeTestimonial.designation}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="p-3 border border-white/20 rounded-full text-white/60 hover:border-luxury-gold hover:text-luxury-gold transition-all duration-400"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-8 h-[2px] rounded-full transition-all duration-400 ${i === activeIndex ? 'bg-luxury-gold w-12' : 'bg-white/20 hover:bg-white/40'
                  }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 border border-white/20 rounded-full text-white/60 hover:border-luxury-gold hover:text-luxury-gold transition-all duration-400"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
