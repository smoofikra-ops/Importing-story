import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PackageCheck, Factory, MapPin, Smile } from 'lucide-react';

const CountUp = ({ end, duration = 2, suffix = '' }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const endVal = end;
    if (start === endVal) return;

    let totalMilSecDur = duration * 1000;
    let incrementTime = (totalMilSecDur / endVal) * 2;

    let timer = setInterval(() => {
      start += Math.ceil(endVal / 50);
      if (start > endVal) start = endVal;
      setCount(start);
      if (start === endVal) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span className="font-mono">{count}{suffix}</span>;
};

export default function TrustIndicators() {
  const metrics = [
    { value: 500, suffix: '+', label: 'شحنة ناجحة', icon: PackageCheck },
    { value: 120, suffix: '+', label: 'مورد ومصنع', icon: Factory },
    { value: 15, suffix: '+', label: 'مدينة نخدمها', icon: MapPin },
    { value: 98, suffix: '%', label: 'رضا العملاء', icon: Smile }
  ];

  return (
    <section className="py-10 md:py-16 border-y border-border/80 bg-secondary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 max-w-5xl mx-auto">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card p-3 sm:p-5 md:p-7 rounded-xl sm:rounded-2xl md:rounded-3xl text-center flex flex-col items-center justify-center relative overflow-hidden border border-border/70"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-2 sm:mb-3 shrink-0">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </div>
                <p className="text-xl sm:text-2xl md:text-4xl font-bold text-accent mb-0.5 sm:mb-1 leading-none">
                  <CountUp end={metric.value} suffix={metric.suffix} />
                </p>
                <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground font-semibold leading-tight">{metric.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
