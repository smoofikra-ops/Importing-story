import React from 'react';
import { Search, Tags, Handshake, ShieldCheck, PackagePlus, Zap, Crosshair, Truck } from 'lucide-react';
import InfiniteMarquee from '../ui/InfiniteMarquee';
import TiltCard from '../ui/TiltCard';

export default function WhyUs() {
  const row1Reasons = [
    { icon: Search, title: 'نوفر لك المنتج', desc: 'أرسل الصورة أو الرابط، ونبحث لك عن خيار مناسب حسب المواصفات والميزانية.' },
    { icon: Tags, title: 'نقارن الموردين', desc: 'نبحث في شبكة واسعة من المصانع والموردين للوصول إلى الجودة المطلوبة.' },
    { icon: Handshake, title: 'نتفاوض على السعر', desc: 'نعمل على الحصول على أفضل سعر ممكن لزيادة هامش ربحك.' },
    { icon: ShieldCheck, title: 'نفحص المنتجات', desc: 'نقوم بالتأكد من جودة المنتجات ومطابقتها للمواصفات قبل الشحن.' },
  ];

  const row2Reasons = [
    { icon: PackagePlus, title: 'نجمع الطلبات', desc: 'نستلم المنتجات من عدة موردين ونجمعها في شحنة واحدة لتوفير التكاليف.' },
    { icon: Zap, title: 'نشحن بسرعة', desc: 'شحن جوي سريع يضمن وصول بضاعتك في الوقت المناسب.' },
    { icon: Crosshair, title: 'نتابع الشحنة', desc: 'تتبع مباشر ولحظي لحالة طلبك وشحنتك من لوحة تحكمك.' },
    { icon: Truck, title: 'نسلمها لك', desc: 'من المورد حتى باب مستودعك، تتولى نمو تاجر كل الخطوات.' },
  ];

  return (
    <section className="py-10 md:py-20 relative z-10 bg-secondary/5 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-6 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-foreground">ليش نمو تاجر؟</h2>
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
            منظومة متكاملة لتبسيط الاستيراد والشحن الجوي من الصين
          </p>
        </div>
      </div>

      <div className="space-y-2.5 sm:space-y-4">
        {/* Row 1: moves continuously RTL -> LTR */}
        <InfiniteMarquee
          items={row1Reasons}
          direction="left"
          speed={58}
          gap="gap-2 sm:gap-3 md:gap-4"
          pauseOnHover={true}
          renderItem={(item, idx) => (
            <TiltCard key={`r1-${idx}`} maxTilt={2.5}>
              <CardItem item={item} />
            </TiltCard>
          )}
        />

        {/* Row 2: moves continuously LTR -> RTL */}
        <InfiniteMarquee
          items={row2Reasons}
          direction="right"
          speed={62}
          gap="gap-2 sm:gap-3 md:gap-4"
          pauseOnHover={true}
          renderItem={(item, idx) => (
            <TiltCard key={`r2-${idx}`} maxTilt={2.5}>
              <CardItem item={item} />
            </TiltCard>
          )}
        />
      </div>
    </section>
  );
}

interface CardItemProps {
  item: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    desc: string;
  };
}

const CardItem: React.FC<CardItemProps> = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="w-[30vw] min-w-[105px] max-w-[130px] sm:w-[175px] sm:max-w-none md:w-[250px] shrink-0 p-2.5 sm:p-4 md:p-5 rounded-2xl glass-card flex flex-col items-center justify-between text-center min-h-[148px] sm:min-h-[180px] md:min-h-[210px] select-none">
      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-2 md:mb-3 text-accent shrink-0 shadow-sm">
        <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </div>
      <div className="flex-1 flex flex-col justify-center">
        <h3 className="text-[11px] sm:text-xs md:text-base font-bold mb-1 text-foreground leading-snug">
          {item.title}
        </h3>
        <p className="text-[9px] sm:text-[11px] md:text-xs text-muted-foreground leading-snug line-clamp-3 md:line-clamp-none font-normal">
          {item.desc}
        </p>
      </div>
    </div>
  );
};
