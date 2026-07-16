import React from 'react';
import { motion } from 'framer-motion';
import { Search, Tags, Zap, FileCheck, Truck, Crosshair, UserCheck, Camera } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    { icon: Search, title: 'نوفر لك المنتج', desc: 'أرسل الصورة أو الرابط، ونبحث لك عن خيار مناسب حسب المواصفات والميزانية.' },
    { icon: Tags, title: 'سعر منافس', desc: 'نقارن بين أكثر من مورد للوصول إلى سعر مناسب وجودة موثوقة.' },
    { icon: Zap, title: 'شحن سريع', desc: 'مدة الشحن التقديرية من 5 إلى 12 يوم عمل بعد جاهزية الشحنة.' },
    { icon: FileCheck, title: 'الإجراءات علينا', desc: 'نتولى إجراءات الشحن والتجهيز والتخليص ضمن نطاق الخدمة.' },
    { icon: Truck, title: 'توصيل حتى وجهتك', desc: 'استلام من المستودع أو توصيل حسب الاتفاق، والشحن الداخلي يوضح بعرض السعر.' },
    { icon: Crosshair, title: 'تتبع مباشر', desc: 'تابع حالة طلبك وشحنتك من حسابك في الموقع.' },
    { icon: UserCheck, title: 'جهة واحدة للتواصل', desc: 'لا تحتاج للتواصل مع المورد أو شركة الشحن أو المخلص بشكل منفصل.' },
    { icon: Camera, title: 'توثيق واضح', desc: 'يمكن توثيق الاستلام والفحص بالصور والفيديو حسب الخدمة.' },
  ];

  return (
    <section className="py-24 relative z-10 bg-secondary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground">ليش يختارون الشهيلي؟</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {reasons.map((r, idx) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl glass-card text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 text-accent">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{r.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
