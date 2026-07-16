import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Zap, Package, Box, Container } from 'lucide-react';

export default function ShippingMethods() {
  const { t } = useTranslation();

  const methods = [
    {
      title: t('shippingMethods.airFast'),
      icon: Zap,
      active: true,
    },
    {
      title: t('shippingMethods.economic'),
      icon: Package,
      active: true,
    },
    {
      title: t('shippingMethods.samples'),
      icon: Box,
      active: true,
    },
    {
      title: t('shippingMethods.fcl'),
      icon: Container,
      active: false,
    },
    {
      title: t('shippingMethods.lcl'),
      icon: Container,
      active: false,
    }
  ];

  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">{t('shippingMethods.title')}</h2>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-5xl mx-auto">
          {methods.map((method, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`flex-1 min-w-[200px] p-6 rounded-2xl border flex flex-col items-center text-center gap-4 transition-all ${
                method.active 
                  ? 'bg-secondary/40 border-border hover:border-accent/50 hover:bg-secondary/60' 
                  : 'bg-primary/20 border-border opacity-60'
              }`}
            >
              <method.icon className={`w-8 h-8 ${method.active ? 'text-accent' : 'text-muted-foreground'}`} />
              <h3 className="text-lg font-semibold">{method.title}</h3>
              {!method.active && (
                <span className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground font-medium">
                  {t('shippingMethods.comingSoon')}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
