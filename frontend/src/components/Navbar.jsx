import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const smoothScrollTo = useCallback((e, targetId) => {
    e.preventDefault();
    if (!isLanding) {
      // Navigate to landing page with hash
      navigate('/' + targetId);
      return;
    }
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (targetId === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isLanding, navigate]);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Properties', href: '#properties' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Journal', href: '#blog' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleScheduleViewing = (e) => {
    e.preventDefault();
    navigate('/book-consultation');
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const getUserInitials = () => {
    if (profile?.full_name) {
      return profile.full_name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return 'U';
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled
        ? 'bg-luxury-charcoal/95 backdrop-blur-md shadow-2xl py-3'
        : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="flex items-center gap-3 group">
            <div className="relative">
              <span className="font-serif text-3xl sm:text-4xl font-light tracking-luxury-wide text-white transition-colors duration-500">
                PREMIUM
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-light text-luxury-gold ml-2">
                777
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => smoothScrollTo(e, item.href)}
                className="text-white/70 hover:text-luxury-gold text-[13px] font-sans font-medium tracking-luxury uppercase transition-colors duration-400 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold group-hover:w-full transition-all duration-500" />
              </a>
            ))}
          </div>

          {/* Right section — Auth + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <>
                {/* User Avatar */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-luxury-gold/20 border border-luxury-gold/40 flex items-center justify-center">
                    <span className="text-luxury-gold text-[11px] font-sans font-semibold">
                      {getUserInitials()}
                    </span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-1.5 text-white/50 hover:text-white text-[11px] font-sans font-medium tracking-luxury uppercase transition-colors duration-400"
                  >
                    <LogOut size={13} />
                    Logout
                  </button>
                </div>

                {/* CTA — Schedule Viewing */}
                <button
                  onClick={handleScheduleViewing}
                  className="inline-flex items-center px-6 py-2.5 border border-luxury-gold/60 text-luxury-gold text-[12px] font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-luxury-gold hover:text-luxury-charcoal transition-all duration-500"
                >
                  Schedule Viewing
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="text-white/70 hover:text-luxury-gold text-[13px] font-sans font-medium tracking-luxury uppercase transition-colors duration-400"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="inline-flex items-center px-6 py-2.5 border border-luxury-gold/60 text-luxury-gold text-[12px] font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-luxury-gold hover:text-luxury-charcoal transition-all duration-500"
                >
                  Create Account
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-luxury-charcoal/98 backdrop-blur-xl z-40 transition-all duration-500 ${isMobileMenuOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-8">
          {/* Close button */}
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white"
            aria-label="Close menu"
          >
            <X size={28} />
          </button>

          {/* Mobile Logo */}
          <div className="mb-8">
            <span className="font-serif text-3xl font-light tracking-luxury-wide text-white">
              PREMIUM
            </span>
            <span className="font-serif text-3xl font-light text-luxury-gold ml-2">
              777
            </span>
          </div>

          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => { smoothScrollTo(e, item.href); setIsMobileMenuOpen(false); }}
              className="text-white/60 hover:text-luxury-gold text-lg font-sans font-light tracking-luxury uppercase transition-colors duration-400"
            >
              {item.name}
            </a>
          ))}

          {/* Mobile Auth */}
          {user ? (
            <>
              <button
                onClick={() => { navigate('/book-consultation'); setIsMobileMenuOpen(false); }}
                className="mt-4 inline-flex items-center px-8 py-3 border border-luxury-gold/60 text-luxury-gold text-sm font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-luxury-gold hover:text-luxury-charcoal transition-all duration-500"
              >
                Schedule Viewing
              </button>
              <button
                onClick={() => { handleSignOut(); setIsMobileMenuOpen(false); }}
                className="flex items-center gap-2 text-white/40 hover:text-white text-sm font-sans font-light tracking-luxury uppercase transition-colors duration-400"
              >
                <LogOut size={14} />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }}
                className="mt-4 inline-flex items-center px-8 py-3 border border-luxury-gold/60 text-luxury-gold text-sm font-sans font-medium tracking-luxury uppercase rounded-full hover:bg-luxury-gold hover:text-luxury-charcoal transition-all duration-500"
              >
                Login
              </button>
              <button
                onClick={() => { navigate('/register'); setIsMobileMenuOpen(false); }}
                className="text-white/40 hover:text-luxury-gold text-sm font-sans font-light tracking-luxury uppercase transition-colors duration-400"
              >
                Create Account
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
