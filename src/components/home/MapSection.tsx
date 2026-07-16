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
    <section className="py-24 relative z-10 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">مكاتبنا</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">لدينا فريق يعمل في قوانزو بالصين، بالإضافة إلى مستودعنا الرئيسي في الرياض - حي السلي، لمتابعة شحنات عملائنا واستلامها.</p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Animated Gradient Border */}
          <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-accent via-gold to-accent opacity-50 blur-md animate-spin-slow" style={{ animationDuration: '10s' }} />
          
          <div className="relative h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden glass-card bg-background">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115891.80164287754!2d46.7570415!3d24.8073831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1714000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.5) contrast(1.2)' }} 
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
                  className="bg-white/90 dark:bg-black/80 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl border border-white/20 flex flex-col items-center gap-2"
                >
                  <div className="flex gap-1 text-gold">
                    {[...Array(reviews[activeReview].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold whitespace-nowrap">{reviews[activeReview].name}</span>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/90 dark:bg-black/80 rotate-45 border-r border-b border-white/20" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
