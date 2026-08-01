import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';

export default function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const items = [
    { id: 1, type: 'image', title: 'البحث عن المورد', image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c83a56?auto=format&fit=crop&q=80' },
    { id: 2, type: 'image', title: 'التفاوض', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&q=80' },
    { id: 3, type: 'image', title: 'الفحص', image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80' },
    { id: 4, type: 'image', title: 'التغليف', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80' },
    { id: 5, type: 'image', title: 'الشحن الجوي', image: 'https://images.unsplash.com/photo-1570710891163-6d500c59cba6?auto=format&fit=crop&q=80' },
    { id: 6, type: 'image', title: 'الوصول إلى الرياض', image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80' },
  ];

  return (
    <section id="portfolio" className="py-24 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">كيف نعمل؟</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">رحلة شحنتك تمر بعدة مراحل مدروسة لضمان وصولها بأمان.</p>
        </div>

        <div className="relative w-full overflow-hidden">
          {/* Gradient Masks */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee gap-4 md:gap-6 pb-8 pt-4 w-fit">
            {[...items, ...items, ...items].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                onClick={() => setSelectedItem(item)}
                className="w-[280px] md:w-[350px] shrink-0 h-[200px] md:h-[250px] rounded-3xl overflow-hidden relative cursor-pointer group glass-card shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `url(${item.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-80" />
                
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-accent text-sm font-bold mb-2 block">{item.id > 6 ? item.id % 6 || 6 : item.id} المرحلة</span>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          >
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-[210]"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden"
            >
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-auto object-cover max-h-[80vh]" />
              {selectedItem.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-20 h-20 text-white/50" />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
