import React, { useState, useEffect, useRef } from 'react';
import { PackageCheck, Factory, MapPin, Smile, TrendingUp } from 'lucide-react';

interface MetricItem {
  id: number;
  value: number;
  suffix: string;
  label: string;
  subtext: string;
  icon: React.ComponentType<{ className?: string }>;
}

const METRICS: MetricItem[] = [
  { 
    id: 1, 
    value: 500, 
    suffix: '+', 
    label: 'شحنة تم التعامل معها', 
    subtext: 'شحنات استيراد ناجحة تم تسليمها من المصانع إلى أبواب المتاجر',
    icon: PackageCheck 
  },
  { 
    id: 2, 
    value: 120, 
    suffix: '+', 
    label: 'مورد وشريك', 
    subtext: 'شبكة واسعة من المصانع المعتمدة وموردي المنتجات الموثوقين',
    icon: Factory 
  },
  { 
    id: 3, 
    value: 15, 
    suffix: '+', 
    label: 'مدينة نخدمها', 
    subtext: 'تغطية لوجستية مباشرة لجميع مدن ومناطق المملكة العربية السعودية',
    icon: MapPin 
  },
  { 
    id: 4, 
    value: 98, 
    suffix: '%', 
    label: 'رضا العملاء', 
    subtext: 'تقييمات التجار لخدمات الفحص، التخليص الجمركي وسرعة التسليم',
    icon: Smile 
  }
];

export default function TrustIndicators() {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [displayNumber, setDisplayNumber] = useState<number>(500);
  const [progress, setProgress] = useState<number>(0);

  const prevStepRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // Scroll step controller: 0.00-0.25 (Stat 1), 0.25-0.50 (Stat 2), 0.50-0.75 (Stat 3), 0.75-1.00 (Stat 4)
  useEffect(() => {
    let ticking = false;

    const measureScroll = () => {
      if (!containerRef.current || !stageRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const stageRect = stageRef.current.getBoundingClientRect();

      const stickyTop = window.innerHeight * 0.12;
      const scrollableDistance = containerRect.height - stageRect.height;

      if (scrollableDistance <= 0) return;

      const scrolled = stickyTop - containerRect.top;
      const rawProgress = scrolled / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      setProgress(clamped);

      // Map progress to 4 discrete steps
      let step = 0;
      if (clamped < 0.25) {
        step = 0;
      } else if (clamped < 0.50) {
        step = 1;
      } else if (clamped < 0.75) {
        step = 2;
      } else {
        step = 3;
      }

      setActiveStep(step);
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          measureScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    measureScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Number rolling effect: 450ms max duration, cancels/finishes immediately if user scrolls quickly
  useEffect(() => {
    const target = METRICS[activeStep].value;

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    const startTime = performance.now();
    const duration = 450; // 450ms max

    const animateNumber = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progressFraction = Math.min(1, elapsed / duration);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progressFraction, 3);
      const currentVal = Math.round(easeProgress * target);

      setDisplayNumber(currentVal);

      if (progressFraction < 1) {
        animFrameRef.current = requestAnimationFrame(animateNumber);
      } else {
        setDisplayNumber(target);
      }
    };

    animFrameRef.current = requestAnimationFrame(animateNumber);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [activeStep]);

  const currentMetric = METRICS[activeStep];
  const Icon = currentMetric.icon;

  // Release transition at 0.94 -> 1.00
  const releaseProg = progress >= 0.94 ? Math.min(1, (progress - 0.94) / 0.06) : 0;
  const stageOpacity = 1 - releaseProg;
  const stageY = -18 * releaseProg;

  return (
    <section 
      ref={containerRef}
      id="stats-story"
      className="relative w-full bg-transparent mb-12 sm:mb-16"
      style={{
        // Compact scroll corridor: 65svh stage + 80svh scroll distance (Zero dead space)
        height: 'calc(65svh + 80svh)',
      }}
      dir="rtl"
    >
      {/* Sticky Stage */}
      <div 
        ref={stageRef}
        className="sticky top-[12svh] md:top-[16svh] min-h-[380px] max-h-[82svh] flex flex-col justify-center items-center px-4 sm:px-6 z-20 transition-transform duration-75 ease-out will-change-transform"
        style={{
          opacity: stageOpacity,
          transform: `translateY(${stageY}px)`,
        }}
      >
        <div className="w-full max-w-xl mx-auto flex flex-col items-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
            <TrendingUp className="w-3.5 h-3.5 text-accent" />
            <span>أرقام وإنجازات نمو تاجر</span>
          </div>

          {/* H2 Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight leading-tight mb-2 text-center">
            أرقام تعكس ثقة التجار بنا
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8 text-center max-w-md">
            استمر في التمرير لمتابعة مسيرة إنجازاتنا بالأرقام
          </p>

          {/* Central Premium Glass Card */}
          <div className="w-full relative flex justify-center">
            {/* Ambient reaction glow */}
            <div className="absolute -inset-2 sm:-inset-4 rounded-[32px] bg-accent/10 blur-2xl pointer-events-none transition-all duration-500" />

            <div className="relative z-10 w-[calc(100%-20px)] max-w-[480px] rounded-3xl p-6 sm:p-8 bg-white/95 backdrop-blur-xl border border-accent/25 shadow-[0_12px_36px_rgba(15,23,42,0.07)] flex flex-col items-center text-center transition-all duration-300">
              
              {/* Step indicator header */}
              <div className="w-full flex items-center justify-between mb-4 border-b border-border/60 pb-3">
                <span className="text-xs font-mono font-bold text-accent px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20">
                  0{activeStep + 1} / 04
                </span>

                {/* Step indicator pills */}
                <div className="flex items-center gap-1.5">
                  {METRICS.map((_, idx) => (
                    <div 
                      key={`step-dot-${idx}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeStep 
                          ? 'w-6 bg-accent' 
                          : 'w-1.5 bg-border'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Contextual Icon */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-3 sm:mb-4 shadow-sm border border-accent/20">
                <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>

              {/* Large Rolling Number */}
              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-none mb-2 font-mono flex items-center justify-center">
                <span>{displayNumber}</span>
                <span className="text-accent text-3xl sm:text-4xl md:text-5xl ms-1">
                  {currentMetric.suffix}
                </span>
              </div>

              {/* Stat Title */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-1 sm:mb-2 leading-snug">
                {currentMetric.label}
              </h3>

              {/* Supporting context */}
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
                {currentMetric.subtext}
              </p>

              {/* Interactive Scroll hint */}
              <div className="mt-5 sm:mt-6 pt-3 border-t border-border/50 w-full flex items-center justify-center gap-2 text-[11px] sm:text-xs text-muted-foreground/80 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span>مرر للأسفل لاستعراض الرقم التالي</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
