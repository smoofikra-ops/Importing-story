import React, { useRef, useState, useEffect } from 'react';
import { Search, Tags, Handshake, ShieldCheck, PackagePlus, Zap, Crosshair, Truck } from 'lucide-react';

const REASONS = [
  { step: '01', icon: Search, title: 'نوفر لك المنتج', desc: 'أرسل الصورة أو الرابط، ونبحث لك عن خيار مناسب حسب المواصفات والميزانية.' },
  { step: '02', icon: Tags, title: 'نقارن الموردين', desc: 'نبحث في شبكة واسعة من المصانع والموردين للوصول إلى الجودة المطلوبة.' },
  { step: '03', icon: Handshake, title: 'نتفاوض على السعر', desc: 'نعمل على الحصول على أفضل سعر ممكن لزيادة هامش ربحك.' },
  { step: '04', icon: ShieldCheck, title: 'نفحص المنتجات', desc: 'نقوم بالتأكد من جودة المنتجات ومطابقتها للمواصفات قبل الشحن.' },
  { step: '05', icon: PackagePlus, title: 'نجمع الطلبات', desc: 'نستلم المنتجات من عدة موردين ونجمعها في شحنة واحدة لتوفير التكاليف.' },
  { step: '06', icon: Zap, title: 'نشحن بسرعة', desc: 'شحن جوي سريع يضمن وصول بضاعتك في الوقت المناسب.' },
  { step: '07', icon: Crosshair, title: 'نتابع الشحنة', desc: 'تتبع مباشر ولحظي لحالة طلبك وشحنتك من لوحة تحكمك.' },
  { step: '08', icon: Truck, title: 'نسلمها لك', desc: 'من المورد حتى باب مستودعك، تتولى نمو تاجر كل الخطوات.' },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Synchronize card position directly to user scroll (USER SCROLL = UI PROGRESS)
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Active range: when section top reaches 85% of viewport until section bottom reaches 15%
      const startPoint = viewportHeight * 0.85;
      const totalDistance = rect.height + viewportHeight * 0.7;
      const currentProgress = (startPoint - rect.top) / totalDistance;
      const clamped = Math.max(0, Math.min(1, currentProgress));

      setScrollProgress(clamped);

      // Discrete step active focus (Card 1 -> Card 2 -> ... -> Card 8)
      const targetIndex = Math.min(REASONS.length - 1, Math.max(0, Math.floor(clamped * REASONS.length)));
      setActiveIndex(targetIndex);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Compute horizontal translation percentage based on scroll progress (RTL direction)
  // Each card shift is crisp and responsive to small finger gestures
  const maxShiftPercent = (REASONS.length - 2.2) * 22; // smooth shift
  const translateX = scrollProgress * maxShiftPercent;

  return (
    <section 
      ref={sectionRef} 
      className="py-12 md:py-20 relative z-10 bg-transparent overflow-hidden"
      dir="rtl"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          {/* Small Eyebrow Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs sm:text-sm font-semibold mb-3">
            <span>منظومة متكاملة لتبسيط الاستيراد</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 text-foreground tracking-tight">
            ليش نمو تاجر؟
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            منظومة متكاملة لتبسيط الاستيراد والشحن الجوي من الصين
          </p>
        </div>
      </div>

      {/* SINGLE PRIMARY SCROLL-DRIVEN CARD RAIL (No duplicate rows, 42-46vw mobile width showing 2-2.5 cards) */}
      <div className="w-full relative overflow-hidden py-4">
        {/* Subtle Ambient Track Glow */}
        <div className="absolute inset-y-0 start-0 w-12 sm:w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 end-0 w-12 sm:w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div 
          ref={trackRef}
          className="flex gap-3 sm:gap-4 md:gap-5 px-4 sm:px-8 transition-transform duration-100 ease-out will-change-transform"
          style={{
            transform: `translateX(${translateX}%)`,
          }}
        >
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIndex;

            return (
              <div
                key={`why-${idx}`}
                className={`w-[44vw] min-w-[160px] max-w-[240px] sm:w-[240px] md:w-[280px] shrink-0 p-4 sm:p-5 md:p-6 rounded-2xl flex flex-col items-center justify-between text-center select-none border transition-all duration-300 ${
                  isActive 
                    ? 'scale-[1.03] opacity-100 shadow-xl border-accent/40 bg-white ring-2 ring-accent/20 z-20' 
                    : 'scale-[0.97] opacity-80 shadow-sm border-border/80 bg-white/95 hover:opacity-95 z-10'
                }`}
              >
                {/* Step indicator pill */}
                <div className="w-full flex items-center justify-between mb-2">
                  <span className={`text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-accent text-white' : 'bg-secondary text-muted-foreground'
                  }`}>
                    {item.step}
                  </span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                  )}
                </div>

                {/* Icon */}
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-2 sm:mb-3 shrink-0 transition-all ${
                  isActive 
                    ? 'bg-accent text-white shadow-md shadow-accent/25' 
                    : 'bg-accent/10 text-accent border border-accent/15'
                }`}>
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-center w-full">
                  <h3 className={`text-sm sm:text-base md:text-lg font-bold mb-1 leading-snug transition-colors ${
                    isActive ? 'text-accent' : 'text-foreground'
                  }`}>
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal line-clamp-3">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll Progress Step Dots */}
        <div className="flex justify-center items-center gap-1.5 mt-6 sm:mt-8">
          {REASONS.map((_, dotIdx) => (
            <div 
              key={`dot-${dotIdx}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                dotIdx === activeIndex 
                  ? 'w-6 bg-accent' 
                  : 'w-1.5 bg-border hover:bg-muted-foreground/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

