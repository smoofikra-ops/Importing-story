import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

import regeneratedImg1 from '../../assets/images/regenerated_image_1783455107650.png';
import regeneratedImg4 from '../../assets/images/regenerated_image_1783455109673.png';

export default function Gallery() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const images = [
    { src: regeneratedImg1, alt: 'Warehouse packing' },
    { src: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop', alt: 'Cargo shipping' },
    { src: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2070&auto=format&fit=crop', alt: 'Quality control' },
    { src: regeneratedImg4, alt: 'Team meeting' }
  ];

  return (
    <section className="py-20 relative z-10 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">{isAr ? 'نوثق كل خطوة' : 'We document every step'}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {isAr ? 'من الفحص في المصنع إلى التغليف في مستودعاتنا بالصين، كل شيء موثق.' : 'From factory inspection to packing in our China warehouse, everything is documented.'}
          </p>
        </div>
        
        {/* Horizontal scroll container for mobile, grid for desktop */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto snap-x snap-mandatory pb-4 hide-scrollbar">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="w-[85vw] md:w-auto shrink-0 snap-center rounded-3xl overflow-hidden aspect-square md:aspect-video border border-border group cursor-pointer relative"
            >
              <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors z-10" />
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
