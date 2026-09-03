import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowLeft, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

const MESSAGES = [
  "المنتج غير متوفر في المملكة؟",
  "تحتاج توفر نفس المنتج طوال فترة التعاقد؟",
  "تبحث عن سعر أقل من السوق؟",
  "تحتاج كميات كبيرة ومتوفرة باستمرار؟",
  "المورد ما يشحن للسعودية؟",
  "ما تعرف تتأكد من موثوقية المورد؟",
  "خايف من اختلاف الجودة عن المطلوب؟",
  "متابعة المورد تأخذ منك وقت؟",
  "إجراءات الشحن والتخليص معقدة عليك؟",
  "تحتاج تجمع منتجات من أكثر من مورد؟",
  "أرسل لنا طلبك... ونرتب لك الباقي."
];

export default function PainPoints() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [displayedText, setDisplayedText] = useState<string>(MESSAGES[0]);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  // Framer motion scroll tracking inside the sticky runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (progress) => {
      // Map 0 -> 1 progress to step 0 -> 10
      const clamped = Math.max(0, Math.min(0.999, progress));
      const step = Math.floor(clamped * MESSAGES.length);
      setActiveIdx(step);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  // Typewriter effect synchronized with scroll progress
  useEffect(() => {
    const targetText = MESSAGES[activeIdx];
    const prefersReducedMotion = typeof window !== 'undefined' && 
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayedText(targetText);
      return;
    }

    let isMounted = true;
    setIsTyping(true);

    // Fast erase then type new sentence
    const current = displayedText;
    if (current === targetText) {
      setIsTyping(false);
      return;
    }

    let eraseTimer: NodeJS.Timeout;
    let typeTimer: NodeJS.Timeout;

    // Erase quickly (14ms per character)
    const erase = (text: string) => {
      if (!isMounted) return;
      if (text.length > 0) {
        setDisplayedText(text.slice(0, -1));
        eraseTimer = setTimeout(() => erase(text.slice(0, -1)), 14);
      } else {
        // Start typing target text
        type(0);
      }
    };

    // Type new sentence (26ms per character)
    const type = (charIdx: number) => {
      if (!isMounted) return;
      if (charIdx <= targetText.length) {
        setDisplayedText(targetText.slice(0, charIdx));
        typeTimer = setTimeout(() => type(charIdx + 1), 26);
      } else {
        setIsTyping(false);
      }
    };

    erase(current);

    return () => {
      isMounted = false;
      clearTimeout(eraseTimer);
      clearTimeout(typeTimer);
    };
  }, [activeIdx]);

  const isFinalStep = activeIdx === MESSAGES.length - 1;
  const progressRatio = Math.min(1, (activeIdx + 1) / (MESSAGES.length - 1));

  return (
    <div 
      ref={containerRef} 
      className="relative min-h-[220vh] md:min-h-[260vh] bg-background"
    >
      {/* Sticky Panel locks neatly during scroll */}
      <div className="sticky top-16 md:top-24 h-[84vh] min-h-[460px] max-h-[640px] flex flex-col justify-center py-6 px-3 sm:px-6">
        <div className="container mx-auto max-w-3xl">
          {/* Main Title & Supporting Line */}
          <div className="text-center mb-5 sm:mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs sm:text-sm font-semibold mb-3">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>تحديات الاستيراد الشائعة</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-2">
              عندك تحدي في توفير بضاعتك؟
            </h2>
            <p className="text-xs sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto font-medium">
              خل نمو تاجر يرتب لك الحل من المصدر إلى بابك.
            </p>
          </div>

          {/* Interactive Dynamic Typewriter Storytelling Box */}
          <div className="relative">
            {/* Subtle ambient aura */}
            <div className={`absolute inset-0 rounded-3xl blur-2xl transition-all duration-700 pointer-events-none ${
              isFinalStep ? 'bg-accent/20 opacity-90' : 'bg-gold/10 opacity-50'
            }`} />

            <div className="glass-card rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 relative z-10 border border-accent/20 text-center min-h-[220px] sm:min-h-[260px] flex flex-col justify-between shadow-xl">
              {/* Top Bar: Progress Indicator & Step Count */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold text-accent">
                    {isFinalStep ? 'الحل المتكامل' : `${String(activeIdx + 1).padStart(2, '0')} / 10`}
                  </span>
                </div>

                {/* Thin Teal Progress Bar */}
                <div className="w-28 sm:w-44 h-1.5 bg-secondary/30 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-accent to-gold rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(8, progressRatio * 100)}%` }}
                  />
                </div>

                <div className="text-[11px] sm:text-xs text-muted-foreground font-medium">
                  {isFinalStep ? 'جاهز للانطلاق' : 'مرر للأسفل ↓'}
                </div>
              </div>

              {/* Dynamic Typewriter Text Area */}
              <div className="flex-1 flex flex-col items-center justify-center py-3 sm:py-6">
                <div className="min-h-[70px] sm:min-h-[90px] flex items-center justify-center">
                  <h3 className={`font-bold transition-all text-center leading-relaxed tracking-tight ${
                    isFinalStep 
                      ? 'text-xl sm:text-2xl md:text-3xl text-accent drop-shadow-sm' 
                      : 'text-lg sm:text-xl md:text-2xl text-foreground'
                  }`}>
                    {displayedText}
                    <span 
                      className={`inline-block w-[3px] h-[1em] mr-1.5 align-middle bg-accent ${
                        isTyping ? 'opacity-100' : 'animate-pulse'
                      }`}
                      aria-hidden="true"
                    />
                  </h3>
                </div>

                {isFinalStep && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs sm:text-sm font-semibold text-muted-foreground bg-secondary/30 px-4 py-1.5 rounded-full border border-border/60 mt-2"
                  >
                    الخيار المحبب إلى قلوب التجار 🤍
                  </motion.p>
                )}
              </div>

              {/* Action Footer */}
              <div className="pt-3 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-2.5">
                <div className="text-[11px] sm:text-xs text-muted-foreground text-right flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>حلول استيراد متكاملة من فحص المصنع حتى التسليم في الرياض</span>
                </div>

                <a 
                  href="#contact" 
                  className={`w-full sm:w-auto px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shrink-0 ${
                    isFinalStep 
                      ? 'bg-accent text-white shadow-lg shadow-accent/30 hover:scale-105' 
                      : 'bg-secondary/40 text-foreground hover:bg-accent hover:text-white border border-border'
                  }`}
                >
                  <span>أرسل طلبك الآن</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
