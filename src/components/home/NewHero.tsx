import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { PackageSearch, PlaneTakeoff, Calculator, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const DESKTOP_VIDEO = "https://k.top4top.io/m_3850squlp1.mp4";
const MOBILE_VIDEO = "https://nmolabs-cdn.b-cdn.net/nomu-tajer/public/media/hero/mobile/nomu-tajer-hero-mobile.mp4";

export default function NewHero() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  // Scroll storytelling exit transforms for Hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1, 1.025]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.9], prefersReduced ? [1, 1] : [1, 0.35]);
  const contentY = useTransform(scrollYProgress, [0, 0.8], prefersReduced ? [0, 0] : [0, -16]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], prefersReduced ? [1, 1] : [1, 0]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.15;
      videoRef.current.play().catch((e) => {
        console.debug("Video autoplay handled:", e);
      });
    }
  }, [isMobile]);

  const [videoSrc, setVideoSrc] = useState<string>(() => (isMobile ? MOBILE_VIDEO : DESKTOP_VIDEO));

  useEffect(() => {
    setVideoSrc(isMobile ? MOBILE_VIDEO : DESKTOP_VIDEO);
  }, [isMobile]);

  return (
    <section 
      ref={heroRef}
      className="relative h-[84svh] min-h-[550px] max-h-[780px] md:h-auto md:min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Background Video with responsive source & cinematic scroll exit */}
      <div className="absolute inset-0 z-0 bg-slate-950 overflow-hidden">
        <motion.div 
          style={{ scale: videoScale, opacity: videoOpacity }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <video 
            key={videoSrc}
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            preload="auto"
            onError={() => {
              // Fallback to desktop video if mobile CDN stream is unavailable
              if (videoSrc !== DESKTOP_VIDEO) {
                setVideoSrc(DESKTOP_VIDEO);
              }
            }}
            className="w-full h-full object-cover object-center pointer-events-none opacity-95 transition-opacity duration-700"
            style={{ filter: 'brightness(0.96) contrast(1.04)' }}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </motion.div>

        {/* Cinematic light overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-10" 
          style={{ backgroundColor: 'rgba(6, 12, 22, 0.34)' }}
        />

        {/* Top subtle vignette */}
        <div 
          className="absolute top-0 inset-x-0 h-32 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(8, 15, 25, 0.45) 0%, transparent 100%)'
          }}
        />

        {/* Bottom seamless feathered dissolve into #F7F7F3 storytelling canvas */}
        <div 
          className="absolute bottom-0 inset-x-0 h-36 sm:h-48 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(247, 247, 243, 0.4) 55%, #F7F7F3 100%)'
          }}
        />
      </div>

      <div className="container relative z-20 px-3 sm:px-4 md:px-6 flex flex-col items-center text-center mt-14 sm:mt-16 md:mt-24">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-5xl relative will-change-transform"
        >
          {/* Localized contrast pod behind text so video is fully visible without global darkness */}
          <div 
            className="absolute inset-0 -inset-x-4 -inset-y-6 sm:-inset-x-8 sm:-inset-y-8 rounded-3xl z-[-1] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(6, 12, 22, 0.58) 0%, rgba(6, 12, 22, 0.28) 65%, transparent 100%)',
            }}
          />

          <div className="inline-block px-3.5 py-1 md:px-4 md:py-1.5 rounded-full bg-slate-900/80 backdrop-blur-sm border border-white/25 text-white text-xs md:text-sm font-semibold mb-3 md:mb-6 shadow-sm">
            {t('hero.badge')}
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-3 md:mb-5 tracking-tight text-white leading-[1.25] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            {t('hero.title1')} <br />
            <span className="text-gold drop-shadow-[0_2px_10px_rgba(200,155,60,0.4)]">{t('hero.title2')}</span>
          </h1>
          
          <p className="text-sm sm:text-base md:text-xl text-white/95 mb-5 md:mb-9 max-w-xl md:max-w-3xl mx-auto leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] font-medium">
            {t('hero.subtitle')}
          </p>
          
          <div className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 py-3 sm:px-8 sm:py-4 rounded-xl bg-accent text-white font-bold text-sm sm:text-lg shadow-[0_0_20px_rgba(15,118,110,0.4)] hover:shadow-[0_0_30px_rgba(15,118,110,0.6)] transition-all flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto"
            >
              <PackageSearch className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{t('hero.btnSourcing')}</span>
            </motion.a>
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 py-3 sm:px-8 sm:py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm sm:text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto"
            >
              <PlaneTakeoff className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{t('hero.btnShipping')}</span>
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 py-3 sm:px-8 sm:py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-gold font-bold text-sm sm:text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto col-span-1"
            >
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{t('hero.btnFastFulfillment')}</span>
            </motion.a>
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 py-3 sm:px-8 sm:py-4 rounded-xl bg-transparent text-white/90 font-bold text-sm sm:text-lg hover:text-white transition-colors flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto underline underline-offset-4 decoration-white/30 hover:decoration-white col-span-1"
            >
              <Calculator className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{t('hero.btnCalc')}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
