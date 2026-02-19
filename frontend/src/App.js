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
import { Toaster } from 'sonner';

function App() {
  return (
    <div className="App">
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
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
