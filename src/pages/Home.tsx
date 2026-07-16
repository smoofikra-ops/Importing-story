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

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <WhyUs />
      <ShippingDuration />
      <Calculator />
      <Services />
      <PainPoints />
      <Portfolio />
      <TrustIndicators />
      <Testimonials />
      <FAQ />
      <MapSection />
      <Contact />
    </div>
  );
}
