import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle2, Heart } from 'lucide-react';

export default function PainPoints() {
  const points = [
    "المنتج غير متوفر في المملكة.",
    "الأسعار المحلية مرتفعة.",
    "المورد لا يوفر الشحن إلى المملكة.",
    "عدم اليقين من موثوقية المورد.",
    "عدم الإلمام بإجراءات الشحن المعقدة.",
    "التخوف من الرسوم الإضافية المفاجئة.",
    "صعوبة حساب الوزن الحجمي للشحنات.",
    "ضيق الوقت لمتابعة الموردين باستمرار.",
    "الحاجة لجمع منتجات من مصادر متعددة.",
    "الرغبة في وصول المنتجات بأسرع وقت."
  ];

  return (
    <section className="py-24 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-foreground leading-tight">هل تبحث عن منتج ولم تجده؟</h2>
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
              <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center text-success mb-6 relative">
                <CheckCircle2 className="w-10 h-10" />
                <div className="absolute -bottom-2 -right-2 bg-background rounded-full p-1 border border-border">
                  <Heart className="w-5 h-5 text-destructive fill-destructive" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">أرسل لنا طلبك...</h3>
              <p className="text-2xl text-accent font-medium mb-4">وسنتولى عنك الباقي.</p>
              <p className="text-sm font-semibold text-muted-foreground bg-secondary/30 px-4 py-2 rounded-full border border-border/50">الخيار المحبب إلى قلوب التجار 🤍</p>
              
              <a href="#calculator" className="mt-8 px-8 py-4 rounded-xl bg-accent text-white font-bold hover:bg-accent/90 transition-colors w-full flex items-center justify-center gap-2 shadow-lg hover:shadow-accent/20 hover:-translate-y-1">
                أرسل طلبك الآن
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
