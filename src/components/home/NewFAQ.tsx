import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function NewFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: "كم تستغرق عملية الشحن الجوي؟", a: "تستغرق عادة عملية الشحن الجوي من 3 إلى 7 أيام عمل من لحظة استلام البضاعة في مستودعنا بالصين وحتى وصولها إلى الرياض." },
    { q: "كيف يتم احتساب تكلفة الشحن؟", a: "يتم احتساب التكلفة بناءً على الوزن الفعلي أو الحجمي (أيهما أكبر)، بالإضافة إلى أي خدمات أخرى مثل الفحص والتغليف الخاص." },
    { q: "ما الفرق بين الوزن الفعلي والوزن الحجمي؟", a: "الوزن الفعلي هو وزن الشحنة على الميزان، بينما الوزن الحجمي يعتمد على أبعاد الكرتون (الطول × العرض × الارتفاع). شركات الطيران تعتمد القيمة الأعلى بينهما." },
    { q: "هل يمكنكم شراء البضاعة نيابة عني؟", a: "نعم، نقدم خدمة الشراء نيابة عنك وتولي كافة عمليات التفاوض والدفع للموردين لضمان حقوقك." },
    { q: "هل أستطيع شحن منتجات جاهزة لدى موردي؟", a: "بالتأكيد، يمكنك الطلب من المورد إرسال البضاعة مباشرة إلى مستودعاتنا في الصين وسنتولى فحصها وشحنها إليك." },
    { q: "هل توفرون فحص جودة؟", a: "نعم، نوفر خدمة فحص الجودة وتصوير المنتجات للتأكد من مطابقتها للمواصفات المطلوبة قبل شحنها من الصين." },
    { q: "هل يوجد مكتب لكم في الصين؟", a: "نعم، لدينا فريق متكامل يعمل في مدينة قوانزو بالصين لتمثيل عملائنا وإدارة الشحنات." },
    { q: "كيف أستلم شحنتي داخل الرياض؟", a: "بمجرد وصول الشحنة، يمكنك استلامها من مستودعنا الرئيسي في حي السلي بالرياض." },
    { q: "هل يمكن شحنها خارج الرياض؟", a: "نعم، يمكننا ترتيب الشحن الداخلي من مستودعنا بالرياض إلى أي مدينة داخل المملكة." },
    { q: "ما المنتجات التي يمكن استيرادها؟", a: "نستورد معظم المنتجات التجارية المسموحة، وننصح دائماً بالتحقق من متطلبات الجمارك السعودية قبل إتمام الشراء." }
  ];

  return (
    <section id="faq" className="py-16 relative z-10 bg-transparent">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">الأسئلة الشائعة</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl overflow-hidden transition-all duration-300 hover:border-accent/30"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-right"
              >
                <span className="font-bold text-base md:text-lg">{faq.q}</span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shrink-0 ${openIdx === idx ? 'bg-accent text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white'}`}>
                  {openIdx === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                  >
                    <div className="px-5 pb-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
