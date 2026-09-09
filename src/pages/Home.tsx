import React, { useState } from 'react';
import Hero from '../components/home/NewHero';
import Calculator from '../components/home/Calculator';
import Services from '../components/home/NewServices';
import WhyUs from '../components/home/WhyUs';
import ShippingDuration from '../components/home/ShippingDuration';
import PainPoints from '../components/home/PainPoints';
import Portfolio from '../components/home/Portfolio';
import TrustIndicators from '../components/home/TrustIndicators';
import FAQ from '../components/home/FAQ';
import Testimonials from '../components/home/Testimonials';
import MapSection from '../components/home/MapSection';
import Contact from '../components/home/NewContact';
import PremiumDivider from '../components/PremiumDivider';
import StorytellingBackground from '../components/storytelling/StorytellingBackground';
import StoryProgressIndicator from '../components/storytelling/StoryProgressIndicator';

export default function Home() {
  const [challengeExitProgress, setChallengeExitProgress] = useState<number>(0);

  return (
    <div className="relative flex flex-col w-full bg-background overflow-x-clip selection:bg-accent/20">
      {/* Visual Journey Progress Indicator */}
      <StoryProgressIndicator />

      {/* Programmatic Scroll Storytelling Background (Ambient layers, journey route, vehicles & nodes) */}
      <StorytellingBackground />

      {/* Content Stream - One Continuous Narrative Journey */}
      <div className="relative z-10 w-full flex flex-col">
        <Hero />
        
        <WhyUs />
        <PremiumDivider />
        
        <Services />
        <PremiumDivider />

        <ShippingDuration />
        <PremiumDivider />

        <Calculator />
        <PremiumDivider />

        {/* Controlled Sticky Storytelling Chapter: No empty corridors */}
        <PainPoints onExitProgress={setChallengeExitProgress} />

        {/* Portfolio follows naturally with seamless crossfade handover */}
        <Portfolio enterProgress={challengeExitProgress} />
        
        <TrustIndicators />
        
        <Testimonials />
        <div className="hidden md:block">
          <PremiumDivider />
        </div>

        <FAQ />
        <PremiumDivider />
        
        <MapSection />
        <PremiumDivider />
        
        <Contact />
      </div>
    </div>
  );
}
