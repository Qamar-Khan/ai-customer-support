import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ContactSection from './components/ContactSection';
import AIChatWidget from './components/AIChatWidget';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      
      {/* Navbar */}
      <Navbar />

      {/* Main Page Content */}
      <main>
        {/* Hero Section */}
        <section id="home">
          <HeroSection />
        </section>

        {/* Features */}
        <section id="features">
          <FeaturesSection />
        </section>

        {/* How It Works */}
        <section id="how-it-works">
          <HowItWorksSection />
        </section>

        {/* Testimonials */}
        <section id="testimonials">
          <TestimonialsSection />
        </section>

        {/* Contact */}
        <section id="contact">
          <ContactSection />
        </section>

      </main>

      {/* Footer */}
      <Footer />
      {/* Global AI Chat Widget (fixed floating UI) */}
      <AIChatWidget />

    </div>
  );
}

export default App;