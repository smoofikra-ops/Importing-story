import React from 'react';
import Hero from '../components/home/NewHero';
import Calculator from '../components/home/Calculator';
import Services from '../components/home/NewServices';
import WhyUs from '../components/home/WhyUs';
import ShippingDuration from '../components/home/ShippingDuration';
import PainPoints from '../components/home/PainPoints';
import Portfolio from '../components/home/Portfolio';
import TrustIndicators from '../components/home/TrustIndicators';
import FAQ from '../components/home/NewFAQ';
import Testimonials from '../components/home/Testimonials';
import MapSection from '../components/home/MapSection';
import Contact from '../components/home/NewContact';
import PremiumDivider from '../components/PremiumDivider';

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-background relative">
      <Hero />
      
      <div className="relative">
        <div className="absolute inset-0 z-0 bg-fixed bg-cover bg-center opacity-[0.03] dark:opacity-[0.05] pointer-events-none mix-blend-luminosity" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8ed7c83a7a?q=80&w=2000&auto=format&fit=crop')" }}></div>
        <div className="relative z-10">
          <WhyUs />
          <PremiumDivider />
          <Services />
        </div>
      </div>

      <PremiumDivider />

      <div className="relative">
        <div className="absolute inset-0 z-0 bg-fixed bg-cover bg-center opacity-[0.03] dark:opacity-[0.05] pointer-events-none mix-blend-luminosity" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540845511934-7721df75d31b?q=80&w=2000&auto=format&fit=crop')" }}></div>
        <div className="relative z-10">
          <ShippingDuration />
          <PremiumDivider />
          <Calculator />
        </div>
      </div>

      <PremiumDivider />

      <div className="relative">
        <div className="absolute inset-0 z-0 bg-fixed bg-cover bg-center opacity-[0.03] dark:opacity-[0.05] pointer-events-none mix-blend-luminosity" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop')" }}></div>
        <div className="relative z-10">
          <PainPoints />
          <PremiumDivider />
          <Portfolio />
        </div>
      </div>

      <TrustIndicators />
      
      <div className="relative">
        <div className="absolute inset-0 z-0 bg-fixed bg-cover bg-center opacity-[0.03] dark:opacity-[0.05] pointer-events-none mix-blend-luminosity" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=2000&auto=format&fit=crop')" }}></div>
        <div className="relative z-10">
          <Testimonials />
          <PremiumDivider />
          <FAQ />
        </div>
      </div>

      <PremiumDivider />
      
      <MapSection />
      
      <PremiumDivider />
      
      <Contact />
    </div>
  );
}
