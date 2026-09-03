import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function StoryProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 34,
    restDelta: 0.0005
  });

  return (
    <>
      {/* Desktop: Refined Ultra-thin Vertical Track on Edge */}
      <div 
        className="fixed top-1/2 -translate-y-1/2 start-4 z-40 hidden md:flex flex-col items-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-[3px] h-32 bg-slate-300/40 rounded-full overflow-hidden backdrop-blur-sm shadow-inner relative">
          <motion.div 
            className="w-full bg-gradient-to-b from-accent to-gold rounded-full origin-top"
            style={{ scaleY: scaleProgress, height: '100%' }}
          />
        </div>
      </div>

      {/* Mobile: 2px Thin Horizontal Track at Bottom of Viewport */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden pointer-events-none h-[2.5px] bg-slate-200/50 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div 
          className="h-full bg-gradient-to-r from-accent via-gold to-accent rtl:origin-right ltr:origin-left"
          style={{ scaleX: scaleProgress }}
        />
      </div>
    </>
  );
}
