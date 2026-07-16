import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Info } from 'lucide-react';

export default function ShippingDuration() {
  return (
    <section className="py-24 relative z-10 bg-secondary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
            <div className="w-24 h-24 shrink-0 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Clock className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4 text-foreground">متى توصل شحنتك؟</h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                تستغرق عملية الشحن عادةً من <strong className="text-accent font-bold">5 إلى 12 يوم عمل</strong>، ويبدأ احتساب المدة بعد جاهزية المنتجات واستلامها في مستودعنا واعتماد بيانات الشحنة.
              </p>
              
              <div className="flex items-start gap-3 bg-secondary/5 border border-border rounded-xl p-4 text-sm text-muted-foreground text-right">
                <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p>
                  <strong>ملاحظة:</strong> المدة تقديرية وقد تختلف بحسب نوع المنتج، الوزن والحجم، بلد الانطلاق، الوجهة النهائية، أيام العمل والإجازات، الإجراءات النظامية والجمركية، والمنتجات التي تحتاج موافقات خاصة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
