import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, PlaneTakeoff, Navigation, ArrowLeft } from 'lucide-react';
import TiltCard from '../ui/TiltCard';

export default function NewServices() {
  return (
    <section id="services" className="py-12 md:py-24 relative z-10 bg-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 md:mb-5 text-foreground tracking-tight">خدمات نمو تاجر</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            منصة واحدة لتلبية احتياجات نمو تجارتك، سواء كنت تبحث عن منتج أو لديك منتجات جاهزة للشحن.
          </p>
        </div>

        {/* Responsive Grid: Row 1 has 2 primary side-by-side, Row 2 has 1 horizontal tracking card on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
          {/* Primary 1: Sourcing (توفير المنتجات) */}
          <motion.div
            initial={{ opacity: 0.55, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full"
          >
            <TiltCard maxTilt={2.5} className="h-full">
              <div className="group p-5 sm:p-7 md:p-8 rounded-2xl md:rounded-3xl glass-card flex flex-col justify-between h-full border border-border/80 hover:border-accent/30 shadow-md">
                <div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-4 sm:mb-5 group-hover:scale-105 transition-transform shadow-sm">
                    <PackageSearch className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 text-foreground">توفير المنتجات</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5 sm:mb-6 font-normal">
                    أرسل صورة المنتج أو رابطه وسنبحث عن أفضل الموردين ونرسل لك عرض سعر شامل.
                  </p>
                </div>
                <a href="#calculator" className="inline-flex items-center justify-center w-full py-3 sm:py-3.5 rounded-xl bg-accent text-white font-bold text-sm sm:text-base hover:bg-accent/90 transition-colors shadow-sm">
                  وفر لي منتج
                </a>
              </div>
            </TiltCard>
          </motion.div>

          {/* Primary 2: Shipping (شحن المنتجات) */}
          <motion.div
            initial={{ opacity: 0.55, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
            className="h-full"
          >
            <TiltCard maxTilt={2.5} className="h-full">
              <div className="group p-5 sm:p-7 md:p-8 rounded-2xl md:rounded-3xl glass-card flex flex-col justify-between h-full border border-border/80 hover:border-accent/30 shadow-md">
                <div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-secondary/40 flex items-center justify-center text-foreground mb-4 sm:mb-5 group-hover:scale-105 transition-transform shadow-sm">
                    <PlaneTakeoff className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 text-foreground">شحن المنتجات</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5 sm:mb-6 font-normal">
                    إذا كانت منتجاتك جاهزة لدى المورد، استلمناها في مستودع الصين وتولينا الشحن والتسليم.
                  </p>
                </div>
                <a href="#calculator" className="inline-flex items-center justify-center w-full py-3 sm:py-3.5 rounded-xl border-2 border-border hover:border-foreground text-foreground font-bold text-sm sm:text-base hover:bg-foreground hover:text-background transition-all">
                  اشحن منتجاتي
                </a>
              </div>
            </TiltCard>
          </motion.div>

          {/* Secondary Utility: Tracking (تتبع حالة شحنتك) */}
          <motion.div
            initial={{ opacity: 0.55, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="sm:col-span-2 md:col-span-1 h-full"
          >
            <TiltCard maxTilt={2.5} className="h-full">
              <div className="group p-5 sm:p-7 md:p-8 rounded-2xl md:rounded-3xl glass-card flex flex-col justify-between h-full border border-border/80 hover:border-accent/30 shadow-md">
                <div className="flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-0 mb-4 md:mb-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gold/10 flex items-center justify-center text-gold md:mb-5 shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                    <Navigation className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1.5 md:mb-3 text-foreground">تتبع حالة شحنتك</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed md:mb-6 font-normal">
                      تابع سير شحنتك لحظة بلحظة حتى وصولها النهائي إلى مستودع الرياض بأمان.
                    </p>
                  </div>
                </div>
                <a href="/tracking" className="inline-flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 rounded-xl border border-gold/40 text-gold hover:bg-gold hover:text-white font-bold text-sm sm:text-base transition-all">
                  <span>تتبع الشحنة الآن</span>
                  <ArrowLeft className="w-4 h-4" />
                </a>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
