import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Info } from 'lucide-react';
import TiltCard from '../ui/TiltCard';

export default function ShippingDuration() {
  return (
    <section className="py-12 md:py-24 relative z-10 bg-transparent overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        {/* Apple-style transition: Blur -> Sharp with upward translation */}
        <motion.div
          initial={{ opacity: 0.5, y: 24, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <TiltCard maxTilt={1.5}>
            <div className="glass-card rounded-2xl md:rounded-3xl p-6 sm:p-9 md:p-12 border border-border/80 shadow-lg">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-right">
                <div className="w-16 h-16 md:w-24 md:h-24 shrink-0 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shadow-sm">
                  <Clock className="w-8 h-8 md:w-12 md:h-12" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 text-foreground tracking-tight">متى توصل شحنتك؟</h2>
                  <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed mb-5 font-normal">
                    تستغرق عملية الشحن عادةً من <strong className="text-accent font-bold">5 إلى 12 يوم عمل</strong>، ويبدأ احتساب المدة بعد جاهزية المنتجات واستلامها في مستودعنا واعتماد بيانات الشحنة.
                  </p>
                  
                  <div className="flex items-start gap-3 bg-white/70 border border-border/80 rounded-xl p-3.5 sm:p-4 text-xs sm:text-sm text-muted-foreground text-right shadow-sm">
                    <Info className="w-4 h-4 sm:w-5 sm:h-5 text-accent shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>ملاحظة:</strong> المدة تقديرية وقد تختلف بحسب نوع المنتج، الوزن والحجم، بلد الانطلاق، الوجهة النهائية، أيام العمل والإجازات، الإجراءات النظامية والجمركية، والمنتجات التي تحتاج موافقات خاصة.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
