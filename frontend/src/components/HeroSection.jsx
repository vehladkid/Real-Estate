import React, { useState, useEffect } from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { locations, priceRanges, propertyTypes } from '../data/mockData';
import { toast } from 'sonner';
import { useScrollReveal } from '../hooks/useScrollReveal';

const HeroSection = () => {
  const [searchData, setSearchData] = useState({
    location: '',
    propertyType: '',
    priceRange: '',
    keyword: ''
  });
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    // Trigger hero animations after mount
    const timer = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const searchRef = useScrollReveal({ threshold: 0.2 });

  const handleSearch = (e) => {
    e.preventDefault();
    toast.success('Searching for properties...', {
      description: `Location: ${searchData.location || 'Any'}, Type: ${searchData.propertyType || 'Any'}`
    });
  };

  return (
    <>
      {/* ── Cinematic Hero ── */}
      <div id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Cinematic gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-charcoal/70 via-luxury-charcoal/50 to-luxury-charcoal/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-charcoal/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-32 lg:py-40 text-center">
          {/* Overline */}
          <div
            className={`transition-all duration-1000 delay-300 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
          >
            <span className="inline-block text-luxury-gold text-[11px] sm:text-[13px] font-sans font-medium tracking-luxury-wide uppercase mb-8">
              Delhi NCR's Premier Luxury Real Estate
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className={`font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] font-light text-white leading-[0.95] mb-8 transition-all duration-1000 delay-500 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            Find Your Dream
            <br />
            <span className="text-luxury-gold italic">Luxury</span> Property
          </h1>

          {/* Subtitle */}
          <p
            className={`font-sans text-white/60 text-base sm:text-lg font-light max-w-2xl mx-auto mb-12 leading-relaxed transition-all duration-1000 delay-700 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
          >
            Discover exceptional residences in the most prestigious locations
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-wrap justify-center gap-4 sm:gap-6 transition-all duration-1000 delay-900 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
          >
            <a
              href="#properties"
              onClick={(e) => { e.preventDefault(); document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center px-8 sm:px-10 py-3.5 bg-luxury-gold text-luxury-charcoal text-[12px] sm:text-[13px] font-sans font-semibold tracking-luxury uppercase rounded-full hover:bg-luxury-gold-light transition-all duration-500 shadow-lg shadow-luxury-gold/20"
            >
              View Properties
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center px-8 sm:px-10 py-3.5 border border-white/30 text-white text-[12px] sm:text-[13px] font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-500"
            >
              Schedule Viewing
            </a>
          </div>
        </div>

        {/* Bottom fade to white */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-luxury-white to-transparent z-10" />
      </div>

      {/* ── Search Bar Section (Below Hero) ── */}
      <section className="relative z-20 -mt-20 pb-8">
        <div
          ref={searchRef}
          className="lux-reveal max-w-5xl mx-auto px-6 sm:px-8"
        >
          <div className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-6 lg:p-8 border border-luxury-cream-dark/50">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Location */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/60 tracking-luxury uppercase flex items-center gap-2">
                    <MapPin size={14} className="text-luxury-gold" />
                    Location
                  </label>
                  <Select onValueChange={(value) => setSearchData({ ...searchData, location: value })}>
                    <SelectTrigger className="w-full border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Property Type */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/60 tracking-luxury uppercase flex items-center gap-2">
                    <Home size={14} className="text-luxury-gold" />
                    Property Type
                  </label>
                  <Select onValueChange={(value) => setSearchData({ ...searchData, propertyType: value })}>
                    <SelectTrigger className="w-full border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {propertyTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/60 tracking-luxury uppercase flex items-center gap-2">
                    <DollarSign size={14} className="text-luxury-gold" />
                    Price Range
                  </label>
                  <Select onValueChange={(value) => setSearchData({ ...searchData, priceRange: value })}>
                    <SelectTrigger className="w-full border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      {priceRanges.map((range) => (
                        <SelectItem key={range} value={range}>
                          {range}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Keyword */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans font-semibold text-luxury-charcoal/60 tracking-luxury uppercase flex items-center gap-2">
                    <Search size={14} className="text-luxury-gold" />
                    Keyword
                  </label>
                  <Input
                    type="text"
                    placeholder="Villa, Penthouse..."
                    value={searchData.keyword}
                    onChange={(e) => setSearchData({ ...searchData, keyword: e.target.value })}
                    className="border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full lg:w-auto bg-luxury-charcoal hover:bg-luxury-charcoal-light text-white px-10 py-6 text-[12px] font-sans font-semibold tracking-luxury uppercase rounded-xl transition-all duration-500"
              >
                <Search className="mr-2" size={16} />
                Search Properties
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
