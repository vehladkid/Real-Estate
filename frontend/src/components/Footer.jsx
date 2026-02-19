import React from 'react';
import { Mail, Phone, MapPin, ArrowUp, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Team', href: '#about' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
    ],
    properties: [
      { name: 'Luxury Villas', href: '#properties' },
      { name: 'Penthouses', href: '#properties' },
      { name: 'Commercial', href: '#properties' },
      { name: 'Apartments', href: '#properties' },
    ],
    services: [
      { name: 'Property Search', href: '#services' },
      { name: 'Investment Advisory', href: '#services' },
      { name: 'Legal Support', href: '#services' },
      { name: 'Property Management', href: '#services' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ],
  };

  return (
    <footer className="bg-luxury-charcoal text-white">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Brand Column — 5 cols */}
          <div className="lg:col-span-5">
            {/* Logo */}
            <div className="mb-8">
              <span className="font-serif text-3xl font-light tracking-luxury-wide text-white">
                PREMIUM
              </span>
              <span className="font-serif text-3xl font-light text-luxury-gold ml-2">
                777
              </span>
            </div>

            <p className="font-sans text-white/40 text-sm leading-relaxed max-w-sm mb-8">
              Delhi NCR's premier luxury real estate consultancy. We curate exceptional
              properties for the most discerning clients.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+911204412170" className="flex items-center gap-3 text-white/40 hover:text-luxury-gold transition-colors duration-400 text-sm font-sans">
                <Phone size={14} className="text-luxury-gold" />
                +91 120-4412170
              </a>
              <a href="mailto:info@premium777realtors.com" className="flex items-center gap-3 text-white/40 hover:text-luxury-gold transition-colors duration-400 text-sm font-sans">
                <Mail size={14} className="text-luxury-gold" />
                info@premium777realtors.com
              </a>
              <div className="flex items-start gap-3 text-white/40 text-sm font-sans">
                <MapPin size={14} className="text-luxury-gold mt-0.5 flex-shrink-0" />
                <span>B-25 Ground Floor, Sector 1, Noida, UP 201301</span>
              </div>
            </div>
          </div>

          {/* Link Columns — 7 cols total */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-auto">
              <h4 className="text-[11px] font-sans font-semibold tracking-luxury-wide uppercase text-luxury-gold mb-6">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="font-sans text-white/40 text-sm hover:text-white transition-colors duration-400"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h4 className="font-serif text-xl font-light text-white mb-2">
                Stay Informed
              </h4>
              <p className="font-sans text-white/30 text-sm">
                Subscribe to our newsletter for exclusive listings
              </p>
            </div>
            <form className="flex w-full sm:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 sm:w-64 px-6 py-3 bg-white/5 border border-white/10 text-white text-sm font-sans placeholder:text-white/30 focus:outline-none focus:border-luxury-gold transition-colors duration-400"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-luxury-gold text-luxury-charcoal text-[11px] font-sans font-semibold tracking-luxury uppercase hover:bg-luxury-gold-light transition-colors duration-400"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-sans text-white/20 text-xs">
              © {currentYear} Premium 777 Realtors. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 text-white/20 hover:text-luxury-gold transition-colors duration-400"
                  aria-label={`Social media ${i + 1}`}
                >
                  <Icon size={16} />
                </a>
              ))}

              {/* Back to top */}
              <button
                onClick={scrollToTop}
                className="ml-4 p-2 border border-white/10 text-white/30 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-400 rounded-full"
                aria-label="Back to top"
              >
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
