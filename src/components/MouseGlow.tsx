import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function MouseGlow() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  
  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
      // Slightly change glow if hovering over interactive elements
      const target = e.target as HTMLElement;
      if (target.closest('button') || target.closest('a') || target.closest('.glass-card')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    
    if (window.innerWidth > 768) {
      window.addEventListener('mousemove', updateMousePosition);
    }
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300 hidden md:block"
      animate={{
        background: `radial-gradient(${isHovering ? '800px' : '600px'} circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 102, 255, ${isHovering ? 0.05 : 0.03}), transparent 40%)`
      }}
      transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
    />
  );
}
