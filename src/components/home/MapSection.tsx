import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

export default function MapSection() {
  const [activeReview, setActiveReview] = useState(0);

  const reviews = [
    { name: "فهد خالد", rating: 5 },
    { name: "ريم العتيبي", rating: 5 },
    { name: "عبدالرحمن سعد", rating: 5 }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 md:py-24 relative z-10 bg-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 text-foreground tracking-tight">مكاتبنا ومستودعاتنا</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            لدينا فريق يعمل في قوانزو بالصين، بالإضافة إلى مستودعنا الرئيسي في الرياض - حي السلي، لمتابعة شحنات عملائنا واستلامها.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative h-[300px] sm:h-[380px] md:h-[460px] rounded-2xl md:rounded-[2rem] overflow-hidden glass-card bg-background border border-border/80 shadow-xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115891.80164287754!2d46.7570415!3d24.8073831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1714000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.3) contrast(1.1)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Live Review Bubble */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview}
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: -40 }}
                  exit={{ opacity: 0, scale: 0.8, y: -60 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                  className="bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl border border-border/80 flex flex-col items-center gap-2"
                >
                  <div className="flex gap-1 text-gold">
                    {[...Array(reviews[activeReview].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold whitespace-nowrap text-foreground text-sm sm:text-base">{reviews[activeReview].name}</span>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/95 rotate-45 border-r border-b border-border/80" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
