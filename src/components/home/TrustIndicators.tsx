import React from 'react';
import { motion } from 'framer-motion';

export default function TrustIndicators() {
  const metrics = [
    { value: '500+', label: 'شحنة ناجحة' },
    { value: '120+', label: 'مورد ومصنع' },
    { value: '15+', label: 'مدينة نخدمها' },
    { value: '98%', label: 'رضا العملاء' }
  ];

  return (
    <section className="py-12 border-y border-slate-200 dark:border-white/5 bg-secondary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-24">
          {metrics.map((metric, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-5xl font-bold text-accent mb-2 font-mono">{metric.value}</p>
              <p className="text-sm md:text-lg text-muted-foreground font-medium">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
