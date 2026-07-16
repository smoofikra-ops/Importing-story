import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle2 } from 'lucide-react';

export default function PainPoints() {
  const points = [
    "المنتج غير متوفر في السعودية.",
    "السعر المحلي مرتفع.",
    "المورد لا يشحن للسعودية.",
    "لا تعرف هل المورد موثوق.",
    "لا تعرف إجراءات الشحن.",
    "تخاف من الرسوم المفاجئة.",
    "لا تعرف كيف تحسب الوزن الحجمي.",
    "لا تملك وقتًا لمتابعة المورد.",
    "تحتاج أكثر من منتج من أكثر من متجر.",
    "تريد وصول المنتج بسرعة."
  ];

  return (
    <section className="py-24 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-foreground leading-tight">تدور على منتج وما لقيته؟</h2>
            <div className="space-y-4 mb-8">
              {points.map((point, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <XCircle className="w-5 h-5 text-destructive shrink-0" />
                  <span className="text-lg">{point}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-gold rounded-3xl blur-2xl opacity-20" />
            <div className="glass-card rounded-3xl p-10 relative z-10 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center text-success mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">أرسل لنا المطلوب...</h3>
              <p className="text-2xl text-accent font-medium">ونرتب لك الباقي.</p>
              
              <a href="#calculator" className="mt-10 px-8 py-4 rounded-xl bg-accent text-white font-bold hover:bg-accent/90 transition-colors w-full">
                أرسل طلبك الآن
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
