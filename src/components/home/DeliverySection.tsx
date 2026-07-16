import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Truck } from 'lucide-react';

export default function DeliverySection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 relative z-10 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">{t('delivery.title')}</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <MapPin className="text-accent w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">{t('delivery.inRiyadh')}</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                {t('delivery.collect')}
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                {t('delivery.deliveryRiyadh')}
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Truck className="text-gold w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">{t('delivery.outRiyadh')}</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                {t('delivery.shippingAll')}
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                {t('delivery.costOnCustomer')}
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
