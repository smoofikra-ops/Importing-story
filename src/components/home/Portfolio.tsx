import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import InfiniteMarquee from '../ui/InfiniteMarquee';
import TiltCard from '../ui/TiltCard';

interface StepItem {
  id: number;
  title: string;
  stepName: string;
  desc: string;
  image: string;
}

export default function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<StepItem | null>(null);

  const steps: StepItem[] = [
    { 
      id: 1, 
      stepName: 'المرحلة 1', 
      title: 'طلب وتحديد المنتج', 
      desc: 'استلام تفاصيل ومواصفات المنتج المطلوب من التاجر لبدء الإجراءات.', 
      image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c83a56?auto=format&fit=crop&q=80' 
    },
    { 
      id: 2, 
      stepName: 'المرحلة 2', 
      title: 'البحث عن المورد والتفاوض', 
      desc: 'البحث الميداني في المصانع الصينية والتفاوض على أدنى تكلفة بالجودة المعتمدة.', 
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&q=80' 
    },
    { 
      id: 3, 
      stepName: 'المرحلة 3', 
      title: 'فحص الجودة والمطابقة', 
      desc: 'معاينة دقيقة للعينات والمنتجات في مستودع الصين قبل اعتماد الشحن.', 
      image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80' 
    },
    { 
      id: 4, 
      stepName: 'المرحلة 4', 
      title: 'التجميع والتغليف الآمن', 
      desc: 'دمج الشحنات من مختلف الموردين وتغليفها باحترافية لحمايتها وتوفير التكاليف.', 
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80' 
    },
    { 
      id: 5, 
      stepName: 'المرحلة 5', 
      title: 'الشحن الجوي السريع', 
      desc: 'تسيير الشحنة عبر خطوط الطيران الجوية المباشرة برحلات منتظمة ومجدولة.', 
      image: 'https://images.unsplash.com/photo-1570710891163-6d500c59cba6?auto=format&fit=crop&q=80' 
    },
    { 
      id: 6, 
      stepName: 'المرحلة 6', 
      title: 'الوصول إلى الرياض والتخليص', 
      desc: 'استقبال الشحنة في مطار الرياض وإنهاء الإجراءات الجمركية بكفاءة وسرعة.', 
      image: 'https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&q=80' 
    },
    { 
      id: 7, 
      stepName: 'المرحلة 7', 
      title: 'التسليم المباشر لمستودعك', 
      desc: 'نقل البضائع وتسليمها بسلامة تامة إلى باب متجرك أو مستودعك التجاري.', 
      image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80' 
    },
  ];

  return (
    <section id="portfolio" className="py-10 md:py-20 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-6 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-foreground">كيف نعمل؟</h2>
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
            رحلة شحنتك تمر بـ 7 مراحل مدروسة لضمان وصولها بأمان من المصدر حتى بابك
          </p>
        </div>
      </div>

      {/* Infinite Marquee: 3 cards visible on mobile, slow, readable, gap-free */}
      <div className="py-2">
        <InfiniteMarquee
          items={steps}
          direction="left"
          speed={64}
          gap="gap-2 sm:gap-3 md:gap-5"
          pauseOnHover={true}
          renderItem={(item) => (
            <TiltCard key={`step-${item.id}`} maxTilt={2.5}>
              <div
                onClick={() => setSelectedItem(item)}
                className="w-[30vw] min-w-[105px] max-w-[130px] sm:w-[180px] sm:max-w-none md:w-[270px] shrink-0 h-[145px] sm:h-[185px] md:h-[220px] rounded-2xl overflow-hidden relative cursor-pointer group glass-card shadow-md transition-all duration-300"
              >
                {/* Background photo */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-108" 
                  style={{ backgroundImage: `url(${item.image})` }} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-opacity duration-300 group-hover:from-black/95" />
                
                {/* Zoom indicator on hover */}
                <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3 h-3" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-2.5 sm:p-4 text-right">
                  <span className="text-gold text-[9px] sm:text-xs font-bold block mb-0.5 leading-none">
                    {item.stepName}
                  </span>
                  <h3 className="text-[11px] sm:text-sm md:text-base font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="hidden md:block text-[11px] text-white/80 line-clamp-2 mt-1 font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            </TiltCard>
          )}
        />
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/25 transition-colors z-[210]"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden glass-card p-2 border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-56 sm:h-80 rounded-xl overflow-hidden relative">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.title} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="p-4 text-center">
                <span className="text-gold text-xs font-bold block mb-1">{selectedItem.stepName}</span>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">{selectedItem.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">{selectedItem.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
