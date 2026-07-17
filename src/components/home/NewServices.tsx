import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, PlaneTakeoff } from 'lucide-react';

export default function NewServices() {
  return (
    <section id="services" className="py-24 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground">خدمات نمو تاجر</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            منصة واحدة لتلبية احتياجات نمو تجارتك، سواء كنت تبحث عن منتج أو لديك منتجات جاهزة للشحن.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Journey Two (Sourcing) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group p-10 rounded-3xl glass-card flex flex-col items-start border-2 border-transparent hover:border-accent/20 transition-all duration-300"
          >
            <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform">
              <PackageSearch className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-foreground">أبحث عن منتج</h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 flex-1">
              أرسل صورة المنتج أو رابطه وسنبحث عن أفضل الموردين ونرسل لك عرض سعر.
            </p>
            <a href="#calculator" className="inline-flex items-center justify-center w-full py-4 rounded-xl bg-accent text-white font-bold text-lg hover:bg-accent/90 transition-colors">
              وفر لي منتج
            </a>
          </motion.div>

          {/* Journey One (Shipping) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group p-10 rounded-3xl glass-card flex flex-col items-start border-2 border-transparent hover:border-accent/20 transition-all duration-300"
          >
            <div className="w-20 h-20 rounded-2xl bg-secondary/20 flex items-center justify-center text-foreground mb-8 group-hover:scale-110 transition-transform">
              <PlaneTakeoff className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-foreground">لدي منتجات جاهزة</h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 flex-1">
              إذا كانت منتجاتك جاهزة لدى المورد، أرسلها إلى مستودعنا وسنتولى الشحن والمتابعة حتى التسليم.
            </p>
            <a href="#calculator" className="inline-flex items-center justify-center w-full py-4 rounded-xl border-2 border-border text-foreground font-bold text-lg hover:border-foreground hover:bg-foreground hover:text-background transition-all">
              اشحن منتجاتي
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}