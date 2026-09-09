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
import { useScrollStepper } from '../../hooks/useScrollStepper';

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

// Ambient subtle reaction for each challenge step
const STEP_AMBIENT = [
  { glow: 'rgba(15, 118, 110, 0.05)', border: 'rgba(15, 118, 110, 0.16)' },
  { glow: 'rgba(200, 155, 60, 0.05)', border: 'rgba(200, 155, 60, 0.16)' },
  { glow: 'rgba(13, 148, 136, 0.05)', border: 'rgba(13, 148, 136, 0.16)' },
  { glow: 'rgba(5, 150, 105, 0.05)', border: 'rgba(5, 150, 105, 0.16)' },
  { glow: 'rgba(14, 116, 144, 0.06)', border: 'rgba(14, 116, 144, 0.18)' },
  { glow: 'rgba(15, 118, 110, 0.09)', border: 'rgba(200, 155, 60, 0.25)' },
];

interface PainPointsProps {
  onExitProgress?: (progress: number) => void;
}

export default function PainPoints({ onExitProgress }: PainPointsProps) {
  const stickyRef = useRef<HTMLDivElement>(null);

  // useScrollStepper: 6 steps (0 to 5, 01 to 06), 1 gesture per step, release only after 06
  const { index: activeStep, isPinned, isReducedMotion } = useScrollStepper({
    steps: 6,
    ref: stickyRef,
  });

  const [displayedText, setDisplayedText] = useState<string>(CHALLENGES[0]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [textAnimState, setTextAnimState] = useState<{ opacity: number; translateY: number }>({
    opacity: 1,
    translateY: 0,
  });

  const prevStepRef = useRef<number>(0);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Notify floating contact buttons while chapter is pinned
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('nomu-chapter-active', { detail: { active: isPinned } })
    );
  }, [isPinned]);

  // Clean handover when reached the last step
  useEffect(() => {
    if (onExitProgress) {
      onExitProgress(activeStep === 5 ? 1 : 0);
    }
  }, [activeStep, onExitProgress]);

  // Typewriter effect synced with step transition
  useEffect(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }

    const targetText = CHALLENGES[activeStep];

    if (isReducedMotion) {
      setDisplayedText(targetText);
      setTextAnimState({ opacity: 1, translateY: 0 });
      setIsTyping(false);
      return;
    }

    const stepChanged = activeStep !== prevStepRef.current;
    prevStepRef.current = activeStep;

    if (!stepChanged && displayedText === targetText) {
      setIsTyping(false);
      return;
    }

    // Previous text exit transition
    setTextAnimState({ opacity: 0, translateY: -5 });

    typingTimeoutRef.current = setTimeout(() => {
      setDisplayedText('');
      setTextAnimState({ opacity: 1, translateY: 0 });
      setIsTyping(true);

      let charIndex = 0;
      const typeNextChar = () => {
        if (charIndex <= targetText.length) {
          setDisplayedText(targetText.slice(0, charIndex));
          charIndex++;
          typingTimeoutRef.current = setTimeout(typeNextChar, 22);
        } else {
          setIsTyping(false);
        }
      };

      typeNextChar();
    }, 50);

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [activeStep, isReducedMotion]);

  // If prefers-reduced-motion is active: skip sticky capture and render all steps stacked vertically
  if (isReducedMotion) {
    return (
      <section id="challenge-story" className="relative w-full py-12 px-4 sm:px-6 max-w-4xl mx-auto" dir="rtl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs sm:text-sm font-semibold mb-3">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>تحديات الاستيراد الشائعة</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight mb-2">
            عندك تحدي في توفير بضاعتك؟
          </h2>
          <p className="text-sm text-muted-foreground">
            خل نمو تاجر يرتب لك الحل من المصدر إلى بابك.
          </p>
        </div>

        <div className="space-y-4">
          {CHALLENGES.map((challenge, idx) => (
            <div 
              key={`reduced-${idx}`}
              className="p-5 rounded-2xl bg-white/95 border border-border/80 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-xs shrink-0">
                  0{idx + 1}
                </div>
                <p className="text-base sm:text-lg font-bold text-foreground">
                  {challenge}
                </p>
              </div>
              <div 
                dir="ltr"
                className="font-mono text-xs font-bold text-accent shrink-0"
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                <bdi dir="ltr">{`0${idx + 1} / 06`}</bdi>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const isLastStep = activeStep === 5;
  const ambient = STEP_AMBIENT[activeStep];

  return (
    <section 
      id="challenge-story" 
      className="challenge-story relative w-full bg-transparent"
      style={{
        // Section root: position relative, height = (steps + 1) * 100svh
        height: 'calc((6 + 1) * 100svh)',
      }}
      dir="rtl"
    >
      {/* =========================================================================
          Inside section root: EXACTLY ONE CHILD
          className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden"
          Full viewport height, content vertically centered. Removes blank half-screen.
          ========================================================================= */}
      <div 
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden"
      >
        {/* Vertically centered content wrapper */}
        <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center relative z-20">
          
          {/* 1. Small Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>تحديات الاستيراد الشائعة</span>
          </div>

          {/* 2. Heading (H2) */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground tracking-tight leading-tight mb-2 sm:mb-2.5 text-center">
            عندك تحدي في توفير بضاعتك؟
          </h2>

          {/* 3. Short Supporting Sentence */}
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-lg mx-auto font-medium leading-relaxed mb-6 sm:mb-8 text-center">
            خل نمو تاجر يرتب لك الحل من المصدر إلى بابك.
          </p>

          {/* 4. Sticky Challenge Card Container */}
          <div className="w-full relative flex justify-center">
            {/* Ambient reaction glow */}
            <div 
              className="absolute -inset-2 sm:-inset-4 rounded-[32px] blur-2xl transition-all duration-700 pointer-events-none"
              style={{
                background: ambient.glow,
              }}
            />

            {/* Central Card */}
            <div 
              className="relative z-10 w-[calc(100%-20px)] max-w-[680px] rounded-[28px] px-5 py-6 sm:px-7 sm:py-7 bg-white/95 backdrop-blur-xl border shadow-[0_10px_36px_rgba(15,23,42,0.06)] flex flex-col justify-between transition-colors duration-500"
              style={{
                borderColor: ambient.border,
              }}
            >
              {/* Card Header: Progress (LTR) & Scroll Hint */}
              <div className="flex items-center justify-between gap-3 mb-3">
                {/* 
                  RTL bug fix: wrap counter in dir="ltr" with <bdi dir="ltr"> and unicodeBidi: isolate
                  Strictly displays "01 / 06", "02 / 06", ..., "06 / 06"
                */}
                <div 
                  dir="ltr"
                  className="font-mono text-xs sm:text-sm font-bold text-accent tracking-wider select-none shrink-0"
                  style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
                >
                  <bdi dir="ltr">{`0${activeStep + 1} / 06`}</bdi>
                </div>

                {/* Gesture / Scroll Hint */}
                <div className="text-[11px] sm:text-xs text-muted-foreground font-medium flex items-center gap-1 select-none">
                  {isLastStep ? (
                    <span className="text-accent font-semibold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      الحل المتكامل مع نمو تاجر
                    </span>
                  ) : (
                    <span>↓ مرر لاكتشاف التحدي التالي</span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1 sm:h-1.5 bg-slate-200/70 rounded-full overflow-hidden mb-4 sm:mb-5">
                <div 
                  className="h-full bg-gradient-to-r from-accent to-gold rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${PROGRESS_FILLS[activeStep]}%` }}
                />
              </div>

              {/* Centered Hero Challenge Sentence */}
              <div className="w-full min-h-[76px] sm:min-h-[88px] flex items-center justify-center py-2">
                <p 
                  className={`text-foreground tracking-tight whitespace-pre-line transition-all duration-150 ${
                    isLastStep ? 'text-accent font-black' : ''
                  }`}
                  style={{
                    fontSize: 'clamp(20px, 5.5vw, 30px)',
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

              {/* Final Solution CTA Reveal on Step 06 */}
              {isLastStep && (
                <div 
                  className="mt-4 pt-3 border-t border-accent/15 flex flex-col items-center justify-center gap-2"
                  style={{
                    animation: 'ctaReveal 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards',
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
                    مهما كان التحدي... نمو تاجر يرتبها لك من المصدر حتى بابك.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* =========================================================================
            OUTER EDGE STORYTELLING ROUTE & 6 NODES
            ========================================================================= */}
        {/* Desktop Route Ladder along side margin */}
        <div 
          className="hidden xl:flex absolute start-6 top-1/2 -translate-y-1/2 flex-col items-start gap-3.5 z-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="flex flex-col gap-3">
            {LOGISTICS_NODES.map((node, idx) => {
              const NodeIcon = node.icon;
              const isActive = activeStep === idx;
              const isPassed = activeStep >= idx;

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

        {/* Mobile Subtle Edge Dots */}
        <div 
          className="xl:hidden absolute start-2.5 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          {LOGISTICS_NODES.map((node, idx) => {
            const isActive = activeStep === idx;
            const isPassed = activeStep >= idx;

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
