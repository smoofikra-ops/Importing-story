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

        <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedItem(item)}
              className="min-w-[300px] md:min-w-[400px] h-[250px] md:h-[300px] rounded-2xl overflow-hidden relative cursor-pointer snap-center group glass-card"
            >
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${item.image})` }} />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {item.type === 'video' && (
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Play className="text-white w-8 h-8 ml-1" />
                  </div>
                )}
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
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
