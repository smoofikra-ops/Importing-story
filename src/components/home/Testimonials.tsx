import React from 'react';
import InfiniteMarquee from '../ui/InfiniteMarquee';
import TiltCard from '../ui/TiltCard';

export default function Testimonials() {
  const reviews = [
    { text: "تعاملت مع منصة نمو تاجر في توفير بضاعة من الصين وكانت الخدمة فوق الممتازة. تابعوا كل خطوة من البداية للنهاية.", author: "محمد العتيبي", type: "صاحب متجر إلكتروني", city: "الرياض" },
    { text: "اللي ميزهم هو الشفافية في التكاليف والأسعار قبل الشراء. استلمت شحنتي في الوقت المحدد بدون تأخير.", author: "أحمد الدوسري", type: "تاجر جملة", city: "جدة" },
    { text: "وفروا لي عناء البحث عن الموردين. لقوا لي مصنع ممتاز ونفذوا طلبي بسرعة واحترافية.", author: "عبدالله الشمري", type: "مؤسسة تجارية", city: "الدمام" },
    { text: "توثيق البضاعة بالصور قبل شحنها ريحني كثير. أنصح بالتعامل معهم لكل شخص يستورد لأول مرة.", author: "خالد العنزي", type: "رائد أعمال", city: "مكة المكرمة" },
    { text: "شحن جوي سريع وتخليص جمركي ميسر. تجربة متكاملة سهلت علي الكثير من الجهد والوقت.", author: "سعود الحربي", type: "مورد معدات", city: "القصيم" },
  ];

  return (
    <section 
      id="testimonials" 
      className="scroll-mt-28 pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-28 md:pb-20 relative z-10 overflow-hidden bg-transparent" 
      dir="rtl"
    >
      <div className="container mx-auto px-4 md:px-6 mb-6 md:mb-12 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 text-foreground tracking-tight">آراء العملاء</h2>
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
          آراء نفخر بها من شركاء نجاحنا في التجارة والاستيراد
        </p>
      </div>

      <div className="py-0 sm:py-2 w-full">
        <InfiniteMarquee
          items={reviews}
          direction="left"
          speed={32}
          gap="gap-4"
          pauseOnHover={true}
          renderItem={(review, idx) => (
            <TiltCard key={`testimonial-${idx}`} maxTilt={2} className="shrink-0">
              <div className="w-[78vw] sm:w-[320px] md:w-[380px] shrink-0 glass-card p-5 sm:p-6 md:p-7 rounded-2xl flex flex-col justify-between min-h-[200px] sm:min-h-[220px] text-right border border-border/80 bg-white/95 shadow-sm">
                <div>
                  <div className="flex justify-between items-start mb-2.5 sm:mb-3">
                    <span className="text-[10px] sm:text-xs bg-accent/10 text-accent px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full font-semibold border border-accent/20">
                      تجربة معتمدة
                    </span>
                    <span className="text-2xl sm:text-3xl text-gold/60 font-serif leading-none">"</span>
                  </div>
                  
                  <p className="text-xs sm:text-sm md:text-base leading-relaxed mb-3 sm:mb-4 text-foreground font-normal line-clamp-4 sm:line-clamp-none text-right">
                    {review.text}
                  </p>
                </div>
                
                <div className="flex items-center gap-2.5 sm:gap-3 pt-3 border-t border-border/60 text-right">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-xs sm:text-sm border border-accent/30">
                    {review.author[0]}
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="font-bold text-foreground text-xs sm:text-sm md:text-base leading-snug">
                      {review.author}
                    </span>
                    <span className="text-[10px] sm:text-xs text-muted-foreground leading-snug">
                      {review.type} • {review.city}
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          )}
        />
      </div>
    </section>
  );
}
