import React, { useRef, useState, useEffect } from 'react';
import { PackageSearch, PlaneTakeoff, Navigation, ArrowLeft } from 'lucide-react';
import { useScrollStepper } from '../../hooks/useScrollStepper';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  ctaText: string;
  ctaHref: string;
  ctaStyle: 'accent' | 'outline' | 'gold';
  hasArrow?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: 'توفير المنتجات',
    description: 'أرسل صورة المنتج أو رابطه وسنبحث عن أفضل الموردين ونرسل لك عرض سعر شامل.',
    icon: PackageSearch,
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    ctaText: 'وفر لي منتج',
    ctaHref: '#calculator',
    ctaStyle: 'accent',
  },
  {
    id: 2,
    title: 'شحن المنتجات',
    description: 'إذا كانت منتجاتك جاهزة لدى المورد، استلمناها في مستودع الصين وتولينا الشحن والتسليم.',
    icon: PlaneTakeoff,
    iconBg: 'bg-secondary/40',
    iconColor: 'text-foreground',
    ctaText: 'اشحن منتجاتي',
    ctaHref: '#calculator',
    ctaStyle: 'outline',
  },
  {
    id: 3,
    title: 'تتبع حالة شحنتك',
    description: 'تابع سير شحنتك لحظة بلحظة حتى وصولها النهائي إلى مستودع الرياض بأمان.',
    icon: Navigation,
    iconBg: 'bg-gold/10',
    iconColor: 'text-gold',
    ctaText: 'تتبع الشحنة الآن',
    ctaHref: '/tracking',
    ctaStyle: 'gold',
    hasArrow: true,
  },
];

export default function NewServices() {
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

  // 3 steps: 1 per card, release only after the 3rd card
  const { index: activeStep } = useScrollStepper({
    steps: 3,
    ref: stickyRef,
  });

  // Reduced motion accessible fallback
  if (isReducedMotion) {
    return (
      <section id="services" className="py-12 md:py-24 relative z-10 bg-transparent" dir="rtl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 md:mb-5 text-foreground tracking-tight">
              خدمات نمو تاجر
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              منصة واحدة لتلبية احتياجات نمو تجارتك، سواء كنت تبحث عن منتج أو لديك منتجات جاهزة للشحن.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div 
                  key={service.id}
                  className="p-5 sm:p-7 md:p-8 rounded-2xl md:rounded-3xl glass-card flex flex-col justify-between border border-border/80 shadow-md bg-white/95"
                >
                  <div>
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${service.iconBg} flex items-center justify-center ${service.iconColor} mb-4 sm:mb-5 shadow-sm`}>
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5 sm:mb-6 font-normal">
                      {service.description}
                    </p>
                  </div>

                  {service.ctaStyle === 'accent' && (
                    <a href={service.ctaHref} className="inline-flex items-center justify-center w-full py-3 sm:py-3.5 rounded-xl bg-accent text-white font-bold text-sm sm:text-base hover:bg-accent/90 transition-colors shadow-sm">
                      {service.ctaText}
                    </a>
                  )}

                  {service.ctaStyle === 'outline' && (
                    <a href={service.ctaHref} className="inline-flex items-center justify-center w-full py-3 sm:py-3.5 rounded-xl border-2 border-border hover:border-foreground text-foreground font-bold text-sm sm:text-base hover:bg-foreground hover:text-background transition-all">
                      {service.ctaText}
                    </a>
                  )}

                  {service.ctaStyle === 'gold' && (
                    <a href={service.ctaHref} className="inline-flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 rounded-xl border border-gold/40 text-gold hover:bg-gold hover:text-white font-bold text-sm sm:text-base transition-all">
                      <span>{service.ctaText}</span>
                      {service.hasArrow && <ArrowLeft className="w-4 h-4" />}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      id="services"
      className="relative w-full bg-transparent"
      style={{
        // Section root height = 4 * 100svh
        height: 'calc(4 * 100svh)',
      }}
      dir="rtl"
    >
      {/* =========================================================================
          Inside section root: EXACTLY ONE CHILD
          className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden"
          Content vertically centered
          ========================================================================= */}
      <div 
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden"
      >
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center relative z-20">
          
          {/* Section Header */}
          <div className="text-center mb-5 sm:mb-7 px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-2 text-foreground tracking-tight leading-tight">
              خدمات نمو تاجر
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
              منصة واحدة لتلبية احتياجات نمو تجارتك، سواء كنت تبحث عن منتج أو لديك منتجات جاهزة للشحن.
            </p>
          </div>

          {/* Stepper indicator bar */}
          <div className="flex items-center justify-between w-[calc(100%-24px)] max-w-[88vw] sm:max-w-[480px] mx-auto mb-4 px-2 select-none">
            {/* Step Counter (wrapped in dir="ltr" to prevent RTL flipping) */}
            <div 
              dir="ltr"
              className="font-mono text-xs font-bold text-accent px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20 select-none shrink-0"
              style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            >
              <bdi dir="ltr">{`0${activeStep + 1} / 03`}</bdi>
            </div>

            {/* Stepper Dots */}
            <div className="flex items-center gap-1.5" dir="ltr">
              {SERVICES.map((_, idx) => (
                <div 
                  key={`service-dot-${idx}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeStep 
                      ? 'w-6 bg-accent' 
                      : 'w-1.5 bg-border'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 
            3D Card Stack Container
            perspective: 1200px, transform-style: preserve-3d
          */}
          <div 
            className="relative w-full flex items-center justify-center mb-10 sm:mb-14"
            style={{
              perspective: '1200px',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Stack viewport bounding box */}
            <div className="relative w-[calc(100%-24px)] max-w-[88vw] sm:max-w-[480px] h-[340px] sm:h-[360px]">
              {SERVICES.map((service, idx) => {
                const Icon = service.icon;
                const delta = idx - activeStep;

                // Card transformation math based on relative position to activeStep
                let transformStyle: React.CSSProperties;

                if (delta < 0) {
                  // Passed card: opacity 0, translateY(-40px)
                  transformStyle = {
                    transform: 'translateY(-40px) scale(1)',
                    opacity: 0,
                    boxShadow: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                    pointerEvents: 'none',
                    zIndex: 10 + idx,
                  };
                } else if (delta === 0) {
                  // Active card: scale(1), translateY(0), opacity 1, full shadow
                  transformStyle = {
                    transform: 'translateY(0px) scale(1)',
                    opacity: 1,
                    boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(15, 118, 110, 0.2)',
                    border: '1px solid rgba(15, 118, 110, 0.2)',
                    backgroundColor: '#ffffff',
                    pointerEvents: 'auto',
                    zIndex: 30,
                  };
                } else if (delta === 1) {
                  // Next card behind it: scale(0.92), translateY(38px), opacity 0.85, visible border & shadow, solid background
                  transformStyle = {
                    transform: 'translateY(38px) scale(0.92)',
                    opacity: 0.85,
                    boxShadow: '0 18px 40px rgba(15, 23, 42, 0.10)',
                    border: '1px solid rgba(15, 23, 42, 0.10)',
                    backgroundColor: '#ffffff',
                    pointerEvents: 'none',
                    zIndex: 20,
                  };
                } else {
                  // Third card deeper: scale(0.84), translateY(70px), opacity 0.65, visible border & shadow, solid background
                  transformStyle = {
                    transform: 'translateY(70px) scale(0.84)',
                    opacity: 0.65,
                    boxShadow: '0 18px 40px rgba(15, 23, 42, 0.10)',
                    border: '1px solid rgba(15, 23, 42, 0.10)',
                    backgroundColor: '#ffffff',
                    pointerEvents: 'none',
                    zIndex: 10,
                  };
                }

                return (
                  <div
                    key={service.id}
                    className="absolute inset-0 w-full h-full rounded-2xl md:rounded-3xl p-5 sm:p-7 md:p-8 flex flex-col justify-between transition-all select-none"
                    style={{
                      ...transformStyle,
                      transformOrigin: 'top center',
                      transition: 'all 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <div>
                      {/* Icon */}
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${service.iconBg} flex items-center justify-center ${service.iconColor} mb-3 sm:mb-4 shadow-sm`}>
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-foreground">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed font-normal">
                        {service.description}
                      </p>
                    </div>

                    {/* CTA Buttons (content and styling preserved exactly) */}
                    <div className="pt-3">
                      {service.ctaStyle === 'accent' && (
                        <a 
                          href={service.ctaHref} 
                          className="inline-flex items-center justify-center w-full py-3 sm:py-3.5 rounded-xl bg-accent text-white font-bold text-sm sm:text-base hover:bg-accent/90 transition-colors shadow-sm"
                        >
                          {service.ctaText}
                        </a>
                      )}

                      {service.ctaStyle === 'outline' && (
                        <a 
                          href={service.ctaHref} 
                          className="inline-flex items-center justify-center w-full py-3 sm:py-3.5 rounded-xl border-2 border-border hover:border-foreground text-foreground font-bold text-sm sm:text-base hover:bg-foreground hover:text-background transition-all"
                        >
                          {service.ctaText}
                        </a>
                      )}

                      {service.ctaStyle === 'gold' && (
                        <a 
                          href={service.ctaHref} 
                          className="inline-flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 rounded-xl border border-gold/40 text-gold hover:bg-gold hover:text-white font-bold text-sm sm:text-base transition-all"
                        >
                          <span>{service.ctaText}</span>
                          {service.hasArrow && <ArrowLeft className="w-4 h-4" />}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interaction hint */}
          <div className="mt-8 pt-2 flex items-center justify-center gap-2 text-[11px] sm:text-xs text-muted-foreground/80 font-medium select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {activeStep === 2 ? (
              <span>تابع التمرير لاستكشاف الخطوات التالية ↓</span>
            ) : (
              <span>مرر للأسفل لاستعراض الخدمة التالية ↓</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
