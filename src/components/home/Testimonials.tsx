import React from 'react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const reviews = [
    { text: "تعاملت مع منصة نمو تاجر في توفير بضاعة من الصين وكانت الخدمة فوق الممتازة. تابعوا كل خطوة من البداية للنهاية.", author: "محمد العتيبي", type: "صاحب متجر إلكتروني", city: "الرياض" },
    { text: "اللي ميزهم هو الشفافية في التكاليف والأسعار قبل الشراء. استلمت شحنتي في الوقت المحدد بدون تأخير.", author: "أحمد الدوسري", type: "تاجر جملة", city: "جدة" },
    { text: "وفروا لي عناء البحث عن الموردين. لقوا لي مصنع ممتاز ونفذوا طلبي بسرعة واحترافية.", author: "عبدالله الشمري", type: "مؤسسة تجارية", city: "الدمام" },
    { text: "توثيق البضاعة بالصور قبل شحنها ريحني كثير. أنصح بالتعامل معهم لكل شخص يستورد لأول مرة.", author: "خالد العنزي", type: "رائد أعمال", city: "مكة المكرمة" },
    { text: "شحن جوي سريع وتخليص جمركي ميسر. تجربة متكاملة سهلت علي الكثير من الجهد.", author: "سعود الحربي", type: "مورد معدات", city: "القصيم" },
  ];

  return (
    <section className="py-24 relative z-10 overflow-hidden bg-background">
      <div className="container mx-auto px-4 md:px-6 mb-16 text-center">
        <h2 className="text-4xl font-bold mb-4 text-foreground">آراء العملاء</h2>
        <p className="text-muted-foreground text-lg">آراء نفخر بها من شركاء نجاحنا.</p>
      </div>

      <div className="relative flex w-full overflow-hidden group">
        {/* Gradient Masks */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-48 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-48 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee-fast group-hover:[animation-play-state:paused] overflow-x-auto md:overflow-x-visible no-scrollbar pb-8 pt-4">
          {[...reviews, ...reviews, ...reviews].map((review, idx) => (
            <div key={idx} className="mx-4 w-[380px] shrink-0 glass-card p-8 rounded-3xl flex flex-col justify-between whitespace-normal relative">
              <span className="absolute top-4 left-6 text-[10px] bg-secondary/10 text-secondary-foreground/60 px-2 py-1 rounded-full border border-border">نموذج</span>
              <p className="text-lg leading-relaxed mb-8 font-medium text-foreground relative z-10 mt-4">
                <span className="text-4xl text-accent opacity-20 absolute -top-6 -right-2">"</span>
                {review.text}
                <span className="text-4xl text-accent opacity-20 absolute -bottom-6 -left-2">"</span>
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 shrink-0 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {review.author[0]}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-foreground">{review.author}</span>
                  <span className="text-sm text-muted-foreground">{review.type} - {review.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
