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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Journey Two (Sourcing) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group p-8 rounded-3xl glass-card flex flex-col items-start border-2 border-transparent hover:border-accent/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
              <PackageSearch className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">أبحث عن منتج</h3>
            <p className="text-muted-foreground text-base leading-relaxed mb-8 flex-1">
              أرسل صورة المنتج أو رابطه وسنبحث عن أفضل الموردين ونرسل لك عرض سعر شامل.
            </p>
            <a href="#calculator" className="inline-flex items-center justify-center w-full py-4 rounded-xl bg-accent text-white font-bold text-lg hover:bg-accent/90 transition-colors">
              وفر لي منتج
            </a>
          </motion.div>

          {/* Journey One (Shipping) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group p-8 rounded-3xl glass-card flex flex-col items-start border-2 border-transparent hover:border-accent/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center text-foreground mb-6 group-hover:scale-110 transition-transform">
              <PlaneTakeoff className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">لدي منتجات جاهزة</h3>
            <p className="text-muted-foreground text-base leading-relaxed mb-8 flex-1">
              إذا كانت منتجاتك جاهزة لدى المورد، أرسلها إلى مستودعنا وسنتولى الشحن والمتابعة حتى التسليم.
            </p>
            <a href="#calculator" className="inline-flex items-center justify-center w-full py-4 rounded-xl border-2 border-border text-foreground font-bold text-lg hover:border-foreground hover:bg-foreground hover:text-background transition-all">
              اشحن منتجاتي
            </a>
          </motion.div>

          {/* Journey Three (Tracking) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group p-8 rounded-3xl glass-card flex flex-col items-start border-2 border-transparent hover:border-accent/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">تتبع حالة شحنتي</h3>
            <p className="text-muted-foreground text-base leading-relaxed mb-8 flex-1">
              أدخل رقم الشحنة وتابع سيرها لحظة بلحظة حتى وصولها إلى وجهتها النهائية بأمان.
            </p>
            <a href="/tracking" className="inline-flex items-center justify-center w-full py-4 rounded-xl border-2 border-border text-foreground font-bold text-lg hover:border-gold hover:bg-gold hover:text-white transition-all">
              تتبع الشحنة
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}