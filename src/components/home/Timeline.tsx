import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Timeline() {
  const { t } = useTranslation();

  const steps = [
    { num: 1, title: t('timeline.s1') },
    { num: 2, title: t('timeline.s2') },
    { num: 3, title: t('timeline.s3') },
    { num: 4, title: t('timeline.s4') },
    { num: 5, title: t('timeline.s5') },
    { num: 6, title: t('timeline.s6') },
  ];

  return (
    <section className="py-20 relative z-10 bg-secondary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">{t('timeline.title')}</h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-secondary -translate-y-1/2 hidden md:block rounded-full"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4 relative z-10">
              {steps.map((step, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary border-2 border-border flex items-center justify-center font-bold text-xl group-hover:border-accent group-hover:text-accent transition-colors shadow-lg z-10 relative">
                    {step.num}
                    {idx !== steps.length - 1 && (
                      <div className="absolute top-full left-1/2 w-0.5 h-8 bg-secondary -translate-x-1/2 md:hidden"></div>
                    )}
                  </div>
                  <h3 className="font-semibold text-muted-foreground max-w-[120px]">{step.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
