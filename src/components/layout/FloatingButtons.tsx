import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';

export default function FloatingButtons() {
  const [isChapterActive, setIsChapterActive] = useState(false);

  useEffect(() => {
    const handleChapterActive = (e: Event) => {
      const customEvent = e as CustomEvent<{ active: boolean }>;
      if (customEvent.detail && typeof customEvent.detail.active === 'boolean') {
        setIsChapterActive(customEvent.detail.active);
      }
    };

    window.addEventListener('nomu-chapter-active', handleChapterActive);
    return () => {
      window.removeEventListener('nomu-chapter-active', handleChapterActive);
    };
  }, []);

  return (
    <div 
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col gap-2.5 md:gap-3 transition-all duration-300 ease-out origin-bottom-right"
      style={{
        transform: isChapterActive ? 'scale(0.88)' : 'scale(1)',
        opacity: isChapterActive ? 0.55 : 1,
      }}
    >
      <motion.a
        href="tel:+966500000000"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.96 }}
        aria-label="اتصل بنا"
        className="w-[44px] h-[44px] md:w-12 md:h-12 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 flex items-center justify-center text-accent transition-all shadow-[0_8px_20px_rgba(15,23,42,0.12)] hover:bg-accent hover:text-white"
      >
        <Phone className="w-4.5 h-4.5 md:w-5 md:h-5" />
      </motion.a>
      
      <motion.a
        href="https://wa.me/966500000000"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.96 }}
        aria-label="تواصل عبر واتساب"
        className="w-[44px] h-[44px] md:w-12 md:h-12 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 flex items-center justify-center text-[#25D366] transition-all shadow-[0_8px_20px_rgba(15,23,42,0.12)] hover:bg-[#25D366] hover:text-white"
      >
        <MessageCircle className="w-4.5 h-4.5 md:w-5 md:h-5" />
      </motion.a>
    </div>
  );
}
