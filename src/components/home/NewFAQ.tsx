import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function NewFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    { q: "كم تستغرق عملية الشحن الجوي؟", a: "تستغرق عادة عملية الشحن الجوي من 5 إلى 12 يوم عمل من لحظة استلام البضاعة في مستودعنا بالصين واعتماد بياناتها وحتى وصولها إلى الرياض." },
    { q: "كيف يتم احتساب تكلفة الشحن؟", a: "يتم احتساب التكلفة بناءً على الوزن المعتمد (الأعلى بين الوزن الفعلي والوزن الحجمي)، بالإضافة إلى أي خدمات إضافية كالفحص الخاص." },
    { q: "ما الفرق بين الوزن الفعلي والحجمي؟", a: "الوزن الفعلي هو قراءة الميزان، بينما الحجمي يحسب من أبعاد الكرتون (الطول × العرض × الارتفاع ÷ 5000). وتعتمد خطوط الطيران القيمة الأكبر." },
    { q: "هل يمكنكم شراء البضاعة نيابة عني؟", a: "نعم، نقدم خدمة توفير المنتجات والتفاوض مع المصانع المعتمدة وتحويل الأموال لضمان أمان تجارتك." },
    { q: "هل أستطيع شحن بضاعة جاهزة لدى موردي؟", a: "بالتأكيد، توجه المورد لتسليم البضاعة لمستودعنا في قوانزو بالصين، ونتولى فحصها وشحنها وتسليمها لك." },
    { q: "هل توفرون فحص جودة قبل الشحن؟", a: "نعم، نوفر فحصاً ظاهرياً وتأكيداً للمواصفات مع تصوير المنتجات قبل انطلاق الشحنة للتأكد من مطابقتها." },
    { q: "هل يوجد لكم فريق في الصين؟", a: "نعم، لدينا فريق عمل ميداني متواجد في مدينة قوانزو الصينية لإدارة الاستلام والمتابعة والتنسيق اليومي." },
    { q: "كيف أستلم شحنتي في الرياض؟", a: "عند وصول الشحنة وجاهزيتها، يمكنك استلامها مباشرة من مستودعنا المعتمد في الرياض أو طلب توصيلها." },
    { q: "هل يمكن الشحن لمدن خارج الرياض؟", a: "نعم، بعد وصول الشحنة للرياض نوفر خيار التوصيل الداخلي السريع إلى كافة مناطق ومدن المملكة." },
    { q: "ما المنتجات المسموح استيرادها؟", a: "نستورد كافة البضائع التجارية المسموح بها نظاماً وفق لوائح هيئة الزكاة والضريبة والجمارك السعودية." }
  ];

  const col1 = faqs.slice(0, 5);
  const col2 = faqs.slice(5, 10);

  const toggle = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-20 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-foreground">الأسئلة الشائعة</h2>
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground">إجابات واضحة ومباشرة لأكثر الأسئلة تكراراً لدى التجار</p>
        </div>

        {/* Desktop: 2-column layout. Mobile: single-column accordion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3.5 md:gap-4 items-start">
          {/* Column 1 */}
          <div className="space-y-2.5 sm:space-y-3.5">
            {col1.map((faq, idx) => {
              const actualIdx = idx;
              const isOpen = openIdx === actualIdx;
              return (
                <div
                  key={actualIdx}
                  className="glass-card rounded-xl overflow-hidden border border-border/70 hover:border-accent/40 transition-all duration-200"
                >
                  <button
                    onClick={() => toggle(actualIdx)}
                    className="w-full px-3.5 sm:px-4 py-3 flex items-center justify-between text-right gap-2 select-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-xs sm:text-sm md:text-base text-foreground leading-snug">{faq.q}</span>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform shrink-0 ${isOpen ? 'bg-accent/15 text-accent rotate-180' : 'bg-secondary/40 text-muted-foreground'}`}>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                      >
                        <div className="px-3.5 sm:px-4 pb-3 pt-0 text-[11px] sm:text-xs md:text-sm text-muted-foreground leading-relaxed border-t border-border/40">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Column 2 */}
          <div className="space-y-2.5 sm:space-y-3.5">
            {col2.map((faq, idx) => {
              const actualIdx = idx + 5;
              const isOpen = openIdx === actualIdx;
              return (
                <div
                  key={actualIdx}
                  className="glass-card rounded-xl overflow-hidden border border-border/70 hover:border-accent/40 transition-all duration-200"
                >
                  <button
                    onClick={() => toggle(actualIdx)}
                    className="w-full px-3.5 sm:px-4 py-3 flex items-center justify-between text-right gap-2 select-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-xs sm:text-sm md:text-base text-foreground leading-snug">{faq.q}</span>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform shrink-0 ${isOpen ? 'bg-accent/15 text-accent rotate-180' : 'bg-secondary/40 text-muted-foreground'}`}>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                      >
                        <div className="px-3.5 sm:px-4 pb-3 pt-0 text-[11px] sm:text-xs md:text-sm text-muted-foreground leading-relaxed border-t border-border/40">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
