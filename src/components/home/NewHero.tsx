import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, PlaneTakeoff, Calculator } from 'lucide-react';

export default function NewHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 bg-slate-950">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
        >
          <source src="https://f.top4top.io/m_3847dg77o1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-background z-10" />
      </div>

      <div className="container relative z-20 px-4 md:px-6 flex flex-col items-center text-center mt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/90 text-sm font-medium mb-6">
            شحن سريع | أسعار منافسة | إجراءات أوضح | تتبع مباشر
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight text-white leading-tight">
            اطلب المنتج الذي تبحث عنه... <br className="hidden md:block" />
            <span className="text-gold">ونحن نوفره ونوصله لك.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
            سواء كانت منتجاتك جاهزة لدى المورد، أو تحتاج فريقًا يبحث عنها ويشتريها نيابة عنك، نتولى العملية من الاستلام والتجهيز وحتى الشحن والتسليم.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-accent text-white font-bold text-lg shadow-[0_0_20px_rgba(15,118,110,0.4)] hover:shadow-[0_0_30px_rgba(15,118,110,0.6)] transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <PackageSearch className="w-5 h-5" />
              وفّر لي منتجًا
            </motion.a>
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <PlaneTakeoff className="w-5 h-5" />
              اشحن منتجاتي
            </motion.a>
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-transparent text-white/90 font-bold text-lg hover:text-white transition-colors flex items-center justify-center gap-2 w-full sm:w-auto underline underline-offset-4 decoration-white/30 hover:decoration-white"
            >
              <Calculator className="w-5 h-5" />
              احسب التكلفة
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
