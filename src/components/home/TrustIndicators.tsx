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
    <section className="py-16 border-y border-slate-200 dark:border-white/5 bg-secondary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-6 md:p-8 rounded-3xl text-center flex flex-col items-center justify-center relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-gold opacity-50" />
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-4">
                  <Icon className="w-7 h-7" />
                </div>
                <p className="text-3xl md:text-5xl font-bold text-accent mb-2">
                  <CountUp end={metric.value} suffix={metric.suffix} />
                </p>
                <p className="text-sm md:text-base text-muted-foreground font-semibold">{metric.label}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
