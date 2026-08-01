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
    <section className="py-16 relative z-10 overflow-hidden bg-transparent">
      <div className="container mx-auto px-4 md:px-6 mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">آراء العملاء</h2>
        <p className="text-muted-foreground text-base md:text-lg">آراء نفخر بها من شركاء نجاحنا.</p>
      </div>
      <div className="relative flex w-full overflow-hidden">
        {/* Gradient Masks */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-64 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-64 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee overflow-x-auto md:overflow-x-visible no-scrollbar pb-12 pt-4">
          {[...reviews, ...reviews, ...reviews].map((review, idx) => (
            <div key={idx} className="mx-4 w-[340px] md:w-[400px] shrink-0 glass-card p-6 md:p-8 rounded-[2rem] rounded-tr-sm flex flex-col justify-between whitespace-normal relative hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-accent/5">
              <span className="absolute top-4 left-6 text-[10px] bg-secondary/30 text-foreground px-2 py-1 rounded-full border border-border font-medium">نموذج</span>
              <p className="text-base md:text-lg leading-relaxed mb-6 font-medium text-foreground relative z-10 mt-2">
                <span className="text-4xl text-accent opacity-20 absolute -top-4 -right-2">"</span>
                {review.text}
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-tr from-accent to-accent/60 flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {review.author[0]}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-foreground text-sm md:text-base">{review.author}</span>
                  <span className="text-xs md:text-sm text-muted-foreground">{review.type} - {review.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
