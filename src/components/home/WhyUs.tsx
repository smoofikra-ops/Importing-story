import React from 'react';
import { motion } from 'framer-motion';
import { Search, Tags, Handshake, ShieldCheck, PackagePlus, Zap, Crosshair, Truck } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    { icon: Search, title: 'نوفر لك المنتج', desc: 'أرسل الصورة أو الرابط، ونبحث لك عن خيار مناسب حسب المواصفات والميزانية.' },
    { icon: Tags, title: 'نقارن الموردين', desc: 'نبحث في شبكة واسعة من المصانع والموردين للوصول إلى الجودة المطلوبة.' },
    { icon: Handshake, title: 'نتفاوض على السعر', desc: 'نعمل على الحصول على أفضل سعر ممكن لزيادة هامش ربحك.' },
    { icon: ShieldCheck, title: 'نفحص المنتجات', desc: 'نقوم بالتأكد من جودة المنتجات ومطابقتها للمواصفات قبل الشحن.' },
    { icon: PackagePlus, title: 'نجمع الطلبات', desc: 'نستلم المنتجات من عدة موردين ونجمعها في شحنة واحدة لتوفير التكاليف.' },
    { icon: Zap, title: 'نشحن بسرعة', desc: 'شحن جوي سريع يضمن وصول بضاعتك في الوقت المناسب.' },
    { icon: Crosshair, title: 'نتابع الشحنة', desc: 'تتبع مباشر ولحظي لحالة طلبك وشحنتك من لوحة تحكمك.' },
    { icon: Truck, title: 'نسلمها لك', desc: 'من المورد حتى باب مستودعك، تتولى نمو تاجر كل الخطوات.' },
  ];

  return (
    <section className="py-24 relative z-10 bg-secondary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground">ليش نمو تاجر؟</h2>
        </div>

        <div className="relative w-full overflow-hidden flex flex-col gap-6 py-4">
          <div className="flex w-fit animate-marquee hover:[animation-play-state:paused] gap-6">
            {[...reasons.slice(0, 4), ...reasons.slice(0, 4), ...reasons.slice(0, 4)].map((r, idx) => {
              const Icon = r.icon;
              return (
                <div
                  key={idx}
                  className="w-[300px] sm:w-[350px] shrink-0 p-8 rounded-3xl glass-card text-center flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 text-accent">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{r.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{r.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="flex w-fit animate-marquee-slow hover:[animation-play-state:paused] gap-6" style={{ animationDirection: 'reverse' }}>
            {[...reasons.slice(4, 8), ...reasons.slice(4, 8), ...reasons.slice(4, 8)].map((r, idx) => {
              const Icon = r.icon;
              return (
                <div
                  key={idx}
                  className="w-[300px] sm:w-[350px] shrink-0 p-8 rounded-3xl glass-card text-center flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 text-accent">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{r.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
