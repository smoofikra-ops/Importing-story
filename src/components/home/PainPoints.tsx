import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  ShieldAlert, 
  Sparkles, 
  Package, 
  Factory, 
  ShieldCheck, 
  Box, 
  Plane, 
  Truck 
} from 'lucide-react';

const CHALLENGES = [
  "المنتج غير متوفر محليًا؟",
  "السعر المحلي أعلى من المتوقع؟",
  "المورد ما يشحن للسعودية؟",
  "مو متأكد من جودة أو موثوقية المورد؟",
  "إجراءات الاستيراد والشحن معقدة؟",
  "تحتاج تجمع بضاعتك من أكثر من مورد؟"
];

const LOGISTICS_NODES = [
  { step: '01', title: 'المصدر', subtitle: 'المصانع المعتمدة', icon: Package },
  { step: '02', title: 'المورد', subtitle: 'التفاوض والأسعار', icon: Factory },
  { step: '03', title: 'الفحص', subtitle: 'مطابقة الجودة', icon: ShieldCheck },
  { step: '04', title: 'التجميع', subtitle: 'توحيد وتغليف', icon: Box },
  { step: '05', title: 'الشحن الجوي', subtitle: 'شحن مباشر وسريع', icon: Plane },
  { step: '06', title: 'التسليم', subtitle: 'تخليص حتى بابك', icon: Truck },
];

const PROGRESS_FILLS = [16.6, 33.3, 50, 66.6, 83.3, 100];

// Ambient subtle reaction for each challenge step (weighted crossfade)
const STEP_AMBIENT = [
  // 01: soft neutral teal
  { glow: 'rgba(15, 118, 110, 0.05)', border: 'rgba(15, 118, 110, 0.16)' },
  // 02: slight warm gold accent
  { glow: 'rgba(200, 155, 60, 0.05)', border: 'rgba(200, 155, 60, 0.16)' },
  // 03: teal
  { glow: 'rgba(13, 148, 136, 0.05)', border: 'rgba(13, 148, 136, 0.16)' },
  // 04: deeper emerald
  { glow: 'rgba(5, 150, 105, 0.05)', border: 'rgba(5, 150, 105, 0.16)' },
  // 05: cool air-freight tint
  { glow: 'rgba(14, 116, 144, 0.06)', border: 'rgba(14, 116, 144, 0.18)' },
  // 06: emerald + warm destination glow
  { glow: 'rgba(15, 118, 110, 0.07)', border: 'rgba(200, 155, 60, 0.20)' },
  // Final solution state: rich emerald + gold triumph
  { glow: 'rgba(15, 118, 110, 0.10)', border: 'rgba(200, 155, 60, 0.26)' },
];

interface PainPointsProps {
  onExitProgress?: (progress: number) => void;
}

export default function PainPoints({ onExitProgress }: PainPointsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSolutionState, setIsSolutionState] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [displayedText, setDisplayedText] = useState<string>(CHALLENGES[0]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [textAnimState, setTextAnimState] = useState<{ opacity: number; translateY: number }>({
    opacity: 1,
    translateY: 0
  });

  const activeStepRef = useRef<number>(0);
  const isSolutionRef = useRef<boolean>(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll listener: single scroll source driving the chapter and outer route
  useEffect(() => {
    let ticking = false;

    const calculateProgress = () => {
      if (!sectionRef.current || !stageRef.current) return;
      const sectionRect = sectionRef.current.getBoundingClientRect();
      const stageRect = stageRef.current.getBoundingClientRect();

      // Compact, responsive scroll budget: quick, responsive gesture advancement with zero dead space
      const isMobile = window.innerWidth < 768;
      const stickyTop = isMobile ? window.innerHeight * 0.08 : window.innerHeight * 0.09;

      const stageHeight = stageRect.height;
      const totalScrollDist = sectionRect.height - stageHeight;

      if (totalScrollDist <= 0) return;

      const scrolled = stickyTop - sectionRect.top;
      const rawProgress = scrolled / totalScrollDist;
      const normalized = Math.max(0, Math.min(1, rawProgress));

      setProgress(normalized);

      // Section ranges: 6 challenges (0 to 5) + final solution state
      // 01: 0.00 – 0.16
      // 02: 0.16 – 0.32
      // 03: 0.32 – 0.48
      // 04: 0.48 – 0.64
      // 05: 0.64 – 0.78
      // 06: 0.78 – 0.88
      // Final Solution: 0.88 – 1.00
      let step = 0;
      let solution = false;

      if (normalized < 0.16) {
        step = 0;
      } else if (normalized < 0.32) {
        step = 1;
      } else if (normalized < 0.48) {
        step = 2;
      } else if (normalized < 0.64) {
        step = 3;
      } else if (normalized < 0.78) {
        step = 4;
      } else if (normalized < 0.88) {
        step = 5;
      } else {
        step = 5;
        solution = true;
      }

      setActiveStep(step);
      setIsSolutionState(solution);

      // Notify floating contact buttons to scale down and dim while chapter is active
      const isChapterActive = normalized > 0.02 && normalized < 0.95;
      window.dispatchEvent(
        new CustomEvent('nomu-chapter-active', { detail: { active: isChapterActive } })
      );

      // Handover to next section ("كيف نعمل؟") at 0.92 -> 1.00
      const exitProg = normalized >= 0.92 ? Math.min(1, (normalized - 0.92) / 0.08) : 0;
      if (onExitProgress) {
        onExitProgress(exitProg);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          calculateProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    calculateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      // Ensure floating buttons return to normal on unmount
      window.dispatchEvent(
        new CustomEvent('nomu-chapter-active', { detail: { active: false } })
      );
    };
  }, [onExitProgress]);

  // Typewriter synchronization: Scroll remains the master controller
  useEffect(() => {
    // 1. Immediately cancel any running typing operation
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }

    const targetText = isSolutionState
      ? 'مهما كان التحدي...\nنمو تاجر يرتبها لك.'
      : CHALLENGES[activeStep];

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayedText(targetText);
      setTextAnimState({ opacity: 1, translateY: 0 });
      setIsTyping(false);
      return;
    }

    const stepChanged =
      activeStep !== activeStepRef.current || isSolutionState !== isSolutionRef.current;
    activeStepRef.current = activeStep;
    isSolutionRef.current = isSolutionState;

    if (!stepChanged && displayedText === targetText) {
      setIsTyping(false);
      return;
    }

    // Previous text: opacity 1 -> 0, translateY 0 -> -6px
    setTextAnimState({ opacity: 0, translateY: -6 });

    typingTimeoutRef.current = setTimeout(() => {
      setDisplayedText('');
      setTextAnimState({ opacity: 1, translateY: 0 });
      setIsTyping(true);

      let charIndex = 0;
      const typeNextChar = () => {
        if (charIndex <= targetText.length) {
          setDisplayedText(targetText.slice(0, charIndex));
          charIndex++;
          // 24ms per Arabic character
          typingTimeoutRef.current = setTimeout(typeNextChar, 24);
        } else {
          setIsTyping(false);
        }
      };

      typeNextChar();
    }, 60);

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [activeStep, isSolutionState]);

  // Chapter release exit transitions (0.94 to 1.00)
  const exitProgress = progress >= 0.94 ? Math.min(1, (progress - 0.94) / 0.06) : 0;
  const stageOpacity = 1 - exitProgress;
  const stageTranslateY = -16 * exitProgress;
  const stageScale = 1 - 0.015 * exitProgress;

  // Thin progress line percentage (16.6% to 100%)
  const currentProgressPercent = isSolutionState ? 100 : PROGRESS_FILLS[activeStep];

  return (
    <section 
      id="challenge-story" 
      ref={sectionRef} 
      className="challenge-story relative w-full bg-transparent mb-12 sm:mb-14 md:mb-16"
      style={{
        // Compact scroll height: 75svh stage + 100svh scroll distance (Zero dead space)
        height: 'calc(75svh + 100svh)',
      }}
    >
      {/* =========================================================================
          ONE COMPLETE STICKY STAGE:
          Contains Badge + Gap + Heading + Supporting Sentence + Gap + Challenge Card
          Pinned responsively at top: 8svh
          ========================================================================= */}
      <div 
        ref={stageRef}
        className="sticky-stage sticky top-[8svh] min-h-[420px] max-h-[86svh] flex flex-col justify-center items-center px-3 sm:px-6 z-20 transition-transform duration-75 ease-out will-change-transform"
        style={{
          opacity: stageOpacity,
          transform: `translateY(${stageTranslateY}px) scale(${stageScale})`,
        }}
      >
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
          {/* 1. Small Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs sm:text-sm font-semibold mb-6 sm:mb-7">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>تحديات الاستيراد الشائعة</span>
          </div>

          {/* 2. Heading (H2) */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground tracking-tight leading-tight mb-2 sm:mb-2.5 text-center">
            عندك تحدي في توفير بضاعتك؟
          </h2>

          {/* 3. Short Supporting Sentence */}
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-lg mx-auto font-medium leading-relaxed mb-8 sm:mb-9 text-center">
            خل نمو تاجر يرتب لك الحل من المصدر إلى بابك.
          </p>

          {/* 4. Sticky Challenge Card Container */}
          <div className="w-full relative flex justify-center">
            {/* Ambient Background Reaction (Subtle weighted crossfade) */}
            <div 
              className="absolute -inset-2 sm:-inset-4 rounded-[32px] blur-2xl transition-all duration-700 pointer-events-none"
              style={{
                background: STEP_AMBIENT[isSolutionState ? 6 : activeStep].glow,
              }}
            />

            {/* Compact Card:
                width: calc(100% - 24px)
                max-width: 680px
                padding: 24px 20px (px-5 py-6)
                border-radius: 28px (rounded-[28px])
            */}
            <div 
              className="relative z-10 w-[calc(100%-24px)] max-w-[680px] rounded-[28px] px-5 py-6 sm:px-7 sm:py-7 bg-white/95 backdrop-blur-xl border shadow-[0_10px_36px_rgba(15,23,42,0.06)] flex flex-col justify-between transition-colors duration-500"
              style={{
                borderColor: STEP_AMBIENT[isSolutionState ? 6 : activeStep].border,
              }}
            >
              {/* Card Header: Progress (LTR) & Scroll Hint */}
              <div className="flex items-center justify-between gap-3 mb-3">
                {/* Numerical Progress (Forced LTR while Arabic UI remains RTL) */}
                <div 
                  dir="ltr"
                  style={{ direction: 'ltr' }}
                  className="font-mono text-xs sm:text-sm font-bold text-accent tracking-wider select-none shrink-0"
                >
                  {isSolutionState ? '06 / 06' : `0${Math.min(6, activeStep + 1)} / 06`}
                </div>

                {/* Scroll Hint */}
                <div className="text-[11px] sm:text-xs text-muted-foreground font-medium flex items-center gap-1 select-none">
                  {isSolutionState ? (
                    <span className="text-accent font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-gold" />
                      الحل المتكامل
                    </span>
                  ) : activeStep === 5 ? (
                    <span>↓ اكتشف كيف نحلها لك</span>
                  ) : (
                    <span>↓ مرر لاكتشاف التحدي التالي</span>
                  )}
                </div>
              </div>

              {/* Thin Premium Progress Bar */}
              <div className="w-full h-1 sm:h-1.5 bg-slate-200/70 rounded-full overflow-hidden mb-4 sm:mb-5">
                <div 
                  className="h-full bg-gradient-to-r from-accent to-gold rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${currentProgressPercent}%` }}
                />
              </div>

              {/* Centered Hero Challenge Sentence */}
              <div className="w-full min-h-[76px] sm:min-h-[86px] flex items-center justify-center py-2">
                <p 
                  className={`text-foreground tracking-tight whitespace-pre-line transition-all duration-150 ${
                    isSolutionState ? 'text-accent font-black' : ''
                  }`}
                  style={{
                    fontSize: 'clamp(22px, 5.8vw, 30px)',
                    fontWeight: 680,
                    lineHeight: 1.55,
                    textAlign: 'center',
                    maxWidth: '92%',
                    marginInline: 'auto',
                    opacity: textAnimState.opacity,
                    transform: `translateY(${textAnimState.translateY}px)`,
                  }}
                >
                  {displayedText}
                  <span 
                    className={`inline-block w-[2.5px] h-[0.9em] mr-1.5 align-middle bg-accent/80 transition-opacity ${
                      isTyping ? 'opacity-100' : 'animate-pulse opacity-60'
                    }`}
                    aria-hidden="true"
                  />
                </p>
              </div>

              {/* Final Solution CTA Reveal (Only in Final State) */}
              {isSolutionState && (
                <div 
                  className="mt-4 pt-3 border-t border-accent/15 flex flex-col items-center justify-center gap-2"
                  style={{
                    animation: 'ctaReveal 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards'
                  }}
                >
                  <a 
                    href="#contact" 
                    className="w-full sm:w-auto px-7 py-2.5 sm:py-3 rounded-xl bg-accent text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_4px_22px_rgba(15,118,110,0.32)] hover:bg-accent-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    <span>أرسل طلبك الآن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </a>
                  <p className="text-[11px] sm:text-xs text-muted-foreground font-medium text-center">
                    من البحث عن المورد حتى وصول بضاعتك.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* =========================================================================
            OUTER EDGE STORYTELLING ROUTE & 6 NODES:
            Positioned along the side/outer edge so it NEVER crosses headings or card
            ========================================================================= */}
        {/* Desktop Route Ladder along side margin */}
        <div 
          className="hidden xl:flex absolute start-6 top-1/2 -translate-y-1/2 flex-col items-start gap-4 z-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="flex flex-col gap-3">
            {LOGISTICS_NODES.map((node, idx) => {
              const NodeIcon = node.icon;
              const isActive = activeStep === idx;
              const isPassed = activeStep >= idx || isSolutionState;

              return (
                <div 
                  key={node.step}
                  className={`flex items-center gap-2.5 transition-all duration-300 ${
                    isActive ? 'scale-105 opacity-100' : isPassed ? 'opacity-75' : 'opacity-30'
                  }`}
                >
                  <div 
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition-colors duration-300 ${
                      isActive 
                        ? 'bg-accent text-white shadow-md shadow-accent/30 ring-2 ring-accent/30' 
                        : isPassed 
                          ? 'bg-accent/15 text-accent' 
                          : 'bg-slate-200/80 text-slate-400'
                    }`}
                  >
                    <NodeIcon className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-bold leading-none ${isActive ? 'text-accent' : 'text-slate-600'}`}>
                      {node.title}
                    </p>
                    <p className="text-[10px] text-muted-foreground leading-none mt-0.5">
                      {node.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Subtle Edge Dots along side margin (never crossing center) */}
        <div 
          className="xl:hidden absolute start-2 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          {LOGISTICS_NODES.map((node, idx) => {
            const isActive = activeStep === idx;
            const isPassed = activeStep >= idx || isSolutionState;

            return (
              <div 
                key={node.step}
                className={`w-1.5 rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'h-4 bg-accent' 
                    : isPassed 
                      ? 'h-1.5 bg-accent/60' 
                      : 'h-1.5 bg-slate-300/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
