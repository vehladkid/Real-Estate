import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize, Heart, Share2, Calendar } from 'lucide-react';
import { featuredProperties } from '../data/mockData';
import { toast } from 'sonner';
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';

const FeaturedProperties = () => {
  const [favorites, setFavorites] = useState([]);
  const headerRef = useScrollReveal();
  const gridRef = useStaggerReveal();
  const navigate = useNavigate();

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
      toast.success('Removed from favorites');
    } else {
      setFavorites([...favorites, id]);
      toast.success('Added to favorites');
    }
  };

  const handleShare = (property) => {
    toast.success('Share link copied to clipboard!');
  };

  const handleBookVisit = (property) => {
    navigate(`/book-visit?propertyId=${property.id}`);
  };

  return (
    <section id="properties" className="py-24 sm:py-32 bg-luxury-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="lux-reveal mb-16 sm:mb-20">
          <span className="text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase">
            Featured Listings
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mt-3 gap-4">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-luxury-charcoal leading-[1.1]">
              Premium Properties
            </h2>
            <p className="font-sans text-luxury-charcoal/50 text-sm max-w-md leading-relaxed">
              Handpicked selection of luxury properties in Delhi NCR's most coveted locations
            </p>
          </div>
          <div className="w-16 h-[1px] bg-luxury-gold mt-8" />
        </div>

        {/* Properties — Alternating Layout */}
        <div ref={gridRef} className="space-y-16 sm:space-y-24 lux-stagger">
          {featuredProperties.map((property, index) => (
            <div
              key={property.id}
              className={`lux-reveal group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${index % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              style={index % 2 === 1 ? { direction: 'rtl' } : {}}
            >
              {/* Image */}
              <div
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
                style={{ direction: 'ltr' }}
              >
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-luxury-charcoal/0 group-hover:bg-luxury-charcoal/10 transition-colors duration-500" />

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <button
                    onClick={() => toggleFavorite(property.id)}
                    className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${favorites.includes(property.id)
                      ? 'bg-luxury-gold text-luxury-charcoal'
                      : 'bg-white/20 text-white hover:bg-luxury-gold hover:text-luxury-charcoal'
                      }`}
                  >
                    <Heart size={16} fill={favorites.includes(property.id) ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => handleShare(property)}
                    className="p-2.5 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-luxury-gold hover:text-luxury-charcoal transition-all duration-300"
                  >
                    <Share2 size={16} />
                  </button>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-luxury-charcoal/80 backdrop-blur-sm text-white text-[10px] font-sans font-semibold tracking-luxury uppercase rounded-full">
                    {property.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4" style={{ direction: 'ltr' }}>
                <span className="text-luxury-gold text-[10px] font-sans font-semibold tracking-luxury-wide uppercase">
                  {property.type} · {property.category}
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-luxury-charcoal leading-tight">
                  {property.title}
                </h3>

                <div className="flex items-center text-luxury-charcoal/50 font-sans text-sm">
                  <MapPin size={14} className="mr-2 text-luxury-gold" />
                  {property.location}
                </div>

                {/* Specs */}
                <div className="flex items-center gap-6 py-4 border-t border-luxury-cream-dark">
                  {property.bedrooms && (
                    <div className="flex items-center gap-2 text-luxury-charcoal/60 font-sans text-sm">
                      <Bed size={16} className="text-luxury-gold" />
                      <span>{property.bedrooms} Beds</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-luxury-charcoal/60 font-sans text-sm">
                    <Bath size={16} className="text-luxury-gold" />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                  <div className="flex items-center gap-2 text-luxury-charcoal/60 font-sans text-sm">
                    <Maximize size={16} className="text-luxury-gold" />
                    <span>{property.area}</span>
                  </div>
                </div>

                {/* Price + CTAs */}
                <div className="flex items-center justify-between pt-2">
                  <span className="font-serif text-3xl font-light text-luxury-charcoal">
                    ₹{property.price}
                  </span>
                  <button
                    onClick={() => handleBookVisit(property)}
                    className="inline-flex items-center gap-2 text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury uppercase hover:text-luxury-gold-dark transition-colors duration-400 group/btn"
                  >
                    <Calendar size={14} />
                    Book Visit
                    <span className="transform group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-20">
          <a
            href="#properties"
            className="inline-flex items-center px-10 py-3.5 border border-luxury-charcoal text-luxury-charcoal text-[12px] font-sans font-semibold tracking-luxury uppercase rounded-full hover:bg-luxury-charcoal hover:text-white transition-all duration-500"
          >
            View All Properties
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
