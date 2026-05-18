import React from 'react';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import PhilosophySection from './components/PhilosophySection'; // NEW
import MachineSection from './components/MachineSection';
import CarouselSection from './components/CarouselSection';
import TestimonialSection from './components/TestimonialSection';
import NetworkSection from './components/NetworkSection'; // NEW
import SafetySection from './components/SafetySection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import FooterSection from './components/FooterSection';

export default function App() {
  return (
    <main className="w-full min-h-screen bg-[#F5F1E7] text-gray-900 font-sans selection:bg-[#C2714F] selection:text-white">
      {/* 1. The Hook */}
      <HeroSection />
      
      {/* 2. The Problem */}
      <ProblemSection />
      
      {/* 3. The Science (Why the problem exists and how we fix it) */}
      <PhilosophySection /> 
      
      {/* 4. The Solution (The Algorithm) */}
      <MachineSection />
      
      {/* 5. The Product (The 4 Weeks) */}
      <CarouselSection />
      
      {/* 6. Social Proof */}
      <TestimonialSection /> 
      
      {/* 7. The Future Vision (Ripple Effect) */}
      <NetworkSection />
      
      {/* 8. Trust & Objections */}
      <SafetySection />
      <PricingSection />
      <FAQSection />
      
      {/* 9. The Close */}
      <FooterSection />
    </main>
  );
}