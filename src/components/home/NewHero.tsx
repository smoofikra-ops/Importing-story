import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, PlaneTakeoff, Calculator, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function NewHero() {
  const { t } = useTranslation();
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (videoRef.current) {
      // Ensuring it plays and possibly increasing playback rate if that's what was meant by 'fast play'
      videoRef.current.playbackRate = 1.25;
      videoRef.current.play().catch((e) => console.error("Auto-play failed:", e));
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 bg-slate-950">
        <video 
          ref={videoRef}
          autoPlay 
          loop 
          muted 
          defaultMuted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src="https://k.top4top.io/m_3850squlp1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/50 to-background z-10" />
      </div>

      <div className="container relative z-20 px-4 md:px-6 flex flex-col items-center text-center mt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl relative"
        >
          {/* Animated Background for Text Visibility */}
          <div className="absolute inset-0 bg-slate-900/40 blur-3xl rounded-[100px] z-[-1] animate-pulse"></div>

          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6">
            {t('hero.badge')}
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight text-white leading-tight drop-shadow-2xl">
            {t('hero.title1')} <br />
            <span className="text-gold drop-shadow-lg">{t('hero.title2')}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-md font-medium">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-accent text-white font-bold text-lg shadow-[0_0_20px_rgba(15,118,110,0.4)] hover:shadow-[0_0_30px_rgba(15,118,110,0.6)] transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <PackageSearch className="w-5 h-5" />
              {t('hero.btnSourcing')}
            </motion.a>
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <PlaneTakeoff className="w-5 h-5" />
              {t('hero.btnShipping')}
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-gold font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Zap className="w-5 h-5" />
              {t('hero.btnFastFulfillment')}
            </motion.a>
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-transparent text-white/90 font-bold text-lg hover:text-white transition-colors flex items-center justify-center gap-2 w-full sm:w-auto underline underline-offset-4 decoration-white/30 hover:decoration-white"
            >
              <Calculator className="w-5 h-5" />
              {t('hero.btnCalc')}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
