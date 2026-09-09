import React, { useState, useEffect, useRef } from 'react';
import { PackageCheck, Factory, MapPin, Smile, TrendingUp } from 'lucide-react';
import { useScrollStepper } from '../../hooks/useScrollStepper';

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
  const stickyRef = useRef<HTMLDivElement>(null);

  // isReducedMotion must be React state set once from matchMedia in its own effect
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  // 4 steps: 500+ shipments, 120+ suppliers, 15+ cities, 98% satisfaction.
  // One gesture per milestone, release only after the fourth.
  const { index: activeStep } = useScrollStepper({
    steps: 4,
    ref: stickyRef,
  });

  const [displayNumber, setDisplayNumber] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // Number animation: keyed to active step, resets to 0 and animates 0 to target over 450ms with ease-out
  useEffect(() => {
    // 1. Cancel any currently running animation frame
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    // 2. Read target from active milestone (METRICS is a module-level constant)
    const targetVal = METRICS[activeStep]?.value ?? 0;

    if (isReducedMotion) {
      setDisplayNumber(targetVal);
      return;
    }

    // 3. Reset displayed value to 0 on step change
    setDisplayNumber(0);

    // 4. Animate 0 to target over 450ms with ease-out curve
    const startTime = performance.now();
    const duration = 450; // 450ms max

    const animateNumber = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progressFraction = Math.min(1, elapsed / duration);
      // Ease out cubic (no overshoot): 1 - (1 - t)^3
      const easeProgress = 1 - Math.pow(1 - progressFraction, 3);
      const currentVal = Math.round(targetVal * easeProgress);

      if (progressFraction < 1) {
        setDisplayNumber(currentVal);
        animFrameRef.current = requestAnimationFrame(animateNumber);
      } else {
        // 5. Final frame sets exact target value: 500, 120, 15, 98
        setDisplayNumber(targetVal);
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(animateNumber);

    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
    };
  }, [activeStep, isReducedMotion]);

  // Reduced motion accessible fallback
  if (isReducedMotion) {
    return (
      <section id="stats-story" className="relative w-full py-12 px-4 sm:px-6 max-w-4xl mx-auto" dir="rtl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs sm:text-sm font-semibold mb-3">
            <TrendingUp className="w-3.5 h-3.5 text-accent" />
            <span>أرقام وإنجازات نمو تاجر</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight mb-2">
            أرقام تعكس ثقة التجار بنا
          </h2>
          <p className="text-sm text-muted-foreground">
            استعراض مسيرة إنجازاتنا بالأرقام والنتائج المثبتة
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {METRICS.map((metric, idx) => {
            const ItemIcon = metric.icon;
            return (
              <div 
                key={`reduced-metric-${idx}`}
                className="p-6 rounded-2xl bg-white/95 border border-border/80 shadow-sm flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-3">
                  <ItemIcon className="w-6 h-6" />
                </div>
                <div 
                  dir="ltr"
                  className="text-3xl font-black text-foreground font-mono mb-1 flex items-center justify-center gap-1"
                  style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
                >
                  <span>{metric.value}</span>
                  <span className="text-accent">{metric.suffix}</span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">{metric.label}</h3>
                <p className="text-xs text-muted-foreground">{metric.subtext}</p>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  const currentMetric = METRICS[activeStep];
  const Icon = currentMetric.icon;

  return (
    <section 
      id="stats-story"
      className="relative w-full bg-transparent mb-0 md:mb-16"
      style={{
        // Section root: position relative, height = (4 + 1) * 100svh = 5 * 100svh
        height: 'calc(5 * 100svh)',
      }}
      dir="rtl"
    >
      {/* =========================================================================
          Inside section root: EXACTLY ONE CHILD
          Full viewport height, content vertically centered on desktop, balanced on mobile.
          ========================================================================= */}
      <div 
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full flex flex-col items-center justify-start pt-10 sm:justify-center sm:pt-0 overflow-hidden"
      >
        <div className="w-full max-w-xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center relative z-20">
          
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
                {/* 
                  RTL BUG 1 FIX: Counter wrapped in dir="ltr" with <bdi dir="ltr"> and unicodeBidi: isolate
                  Strictly renders "01 / 04", "02 / 04", "03 / 04", "04 / 04"
                */}
                <div 
                  dir="ltr"
                  className="font-mono text-xs font-bold text-accent px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20 select-none shrink-0"
                  style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
                >
                  <bdi dir="ltr">{`0${activeStep + 1} / 04`}</bdi>
                </div>

                {/* Step indicator pills */}
                <div className="flex items-center gap-1.5" dir="ltr">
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

              {/* 
                RTL BUG 2 FIX: Number and suffix wrapped in dir="ltr" with gap-1
                Strictly renders as "500+", "120+", "15+", "98%" with suffix on the right
              */}
              <div 
                dir="ltr"
                className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-none mb-2 font-mono flex items-center justify-center gap-1 select-none"
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                <span>{displayNumber}</span>
                <span className="text-accent text-3xl sm:text-4xl md:text-5xl">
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
                {activeStep === 3 ? (
                  <span>اكتشف المزيد في الأقسام التالية ↓</span>
                ) : (
                  <span>مرر للأسفل لاستعراض الرقم التالي ↓</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
