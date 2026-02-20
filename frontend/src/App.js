import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PropertyCategories from './components/PropertyCategories';
import FeaturedProperties from './components/FeaturedProperties';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import BlogSection from './components/BlogSection';
import CTASection from './components/CTASection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CompleteProfilePage from './pages/CompleteProfilePage';
import BookConsultationPage from './pages/BookConsultationPage';
import BookVisitPage from './pages/BookVisitPage';
import { Toaster } from 'sonner';

// Landing page — preserves all existing sections untouched
const LandingPage = () => (
  <>
    <Navbar />
    <HeroSection />
    <PropertyCategories />
    <FeaturedProperties />
    <ServicesSection />
    <AboutSection />
    <TestimonialsSection />
    <BlogSection />
    <CTASection />
    <ContactSection />
    <Footer />
  </>
);

function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  // Lenis smooth scroll — only on landing page
  useEffect(() => {
    if (!isLanding) return;

    const lenis = new Lenis({
      duration: 0.8,
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1.2,
      easing: (t) => t,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [isLanding]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/complete-profile" element={<CompleteProfilePage />} />
        <Route
          path="/book-consultation"
          element={
            <ProtectedRoute>
              <BookConsultationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book-visit"
          element={
            <ProtectedRoute>
              <BookVisitPage />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
