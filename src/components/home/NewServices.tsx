import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, PlaneTakeoff, Navigation, ArrowLeft } from 'lucide-react';
import TiltCard from '../ui/TiltCard';

export default function NewServices() {
  return (
    <section id="services" className="py-10 md:py-20 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-6 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 md:mb-4 text-foreground">خدمات نمو تاجر</h2>
          <p className="text-xs sm:text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
            منصة واحدة لتلبية احتياجات نمو تجارتك، سواء كنت تبحث عن منتج أو لديك منتجات جاهزة للشحن.
          </p>
        </div>

        {/* Responsive Grid: Row 1 has 2 primary side-by-side, Row 2 has 1 horizontal tracking card on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 md:gap-8 max-w-5xl mx-auto">
          {/* Primary 1: Sourcing (توفير المنتجات) */}
          <motion.div
            initial={{ opacity: 0.55, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full"
          >
            <TiltCard maxTilt={2.5} className="h-full">
              <div className="group p-3.5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl glass-card flex flex-col justify-between h-full border border-border/80 hover:border-accent/30 shadow-md">
                <div>
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-3 sm:mb-5 group-hover:scale-105 transition-transform shadow-sm">
                    <PackageSearch className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="text-sm sm:text-xl md:text-2xl font-bold mb-1.5 sm:mb-3 text-foreground">توفير المنتجات</h3>
                  <p className="text-[11px] sm:text-sm md:text-base text-muted-foreground leading-snug sm:leading-relaxed mb-4 sm:mb-6 font-normal">
                    أرسل صورة المنتج أو رابطه وسنبحث عن أفضل الموردين ونرسل لك عرض سعر شامل.
                  </p>
                </div>
                <a href="#calculator" className="inline-flex items-center justify-center w-full py-2 sm:py-3.5 rounded-lg sm:rounded-xl bg-accent text-white font-bold text-xs sm:text-base hover:bg-accent/90 transition-colors shadow-sm">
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
              <div className="group p-3.5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl glass-card flex flex-col justify-between h-full border border-border/80 hover:border-accent/30 shadow-md">
                <div>
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-secondary/30 flex items-center justify-center text-foreground mb-3 sm:mb-5 group-hover:scale-105 transition-transform shadow-sm">
                    <PlaneTakeoff className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="text-sm sm:text-xl md:text-2xl font-bold mb-1.5 sm:mb-3 text-foreground">شحن المنتجات</h3>
                  <p className="text-[11px] sm:text-sm md:text-base text-muted-foreground leading-snug sm:leading-relaxed mb-4 sm:mb-6 font-normal">
                    إذا كانت منتجاتك جاهزة لدى المورد، استلمناها في مستودع الصين وتولينا الشحن والتسليم.
                  </p>
                </div>
                <a href="#calculator" className="inline-flex items-center justify-center w-full py-2 sm:py-3.5 rounded-lg sm:rounded-xl border-2 border-border hover:border-foreground text-foreground font-bold text-xs sm:text-base hover:bg-foreground hover:text-background transition-all">
                  اشحن منتجاتي
                </a>
              </div>
            </TiltCard>
          </motion.div>

          {/* Secondary Utility: Tracking (تتبع حالة شحنتك) - Full width horizontal card on mobile */}
          <motion.div
            initial={{ opacity: 0.55, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="col-span-2 md:col-span-1 h-full"
          >
            <TiltCard maxTilt={2.5} className="h-full">
              <div className="group p-3.5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl glass-card flex flex-col justify-between h-full border border-border/80 hover:border-accent/30 shadow-md">
                <div className="flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-0 mb-3 md:mb-0">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gold/10 flex items-center justify-center text-gold md:mb-5 shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                    <Navigation className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="text-sm sm:text-xl md:text-2xl font-bold mb-1 md:mb-3 text-foreground">تتبع حالة شحنتك</h3>
                    <p className="text-[11px] sm:text-sm md:text-base text-muted-foreground leading-snug sm:leading-relaxed md:mb-6 font-normal">
                      تابع سير شحنتك لحظة بلحظة حتى وصولها النهائي إلى مستودع الرياض بأمان.
                    </p>
                  </div>
                </div>
                <a href="/tracking" className="inline-flex items-center justify-center gap-1.5 w-full py-2 sm:py-3.5 rounded-lg sm:rounded-xl border border-gold/40 text-gold hover:bg-gold hover:text-white font-bold text-xs sm:text-base transition-all">
                  <span>تتبع الشحنة الآن</span>
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
