import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function Locations() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">{isAr ? 'مكاتبنا' : 'Our Locations'}</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden glass-card border border-border"
          >
            <div className="p-6 border-b border-border flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <MapPin className="text-accent w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{isAr ? 'مكتب الصين' : 'China Office'}</h3>
                <p className="text-muted-foreground">{isAr ? 'قوانزو' : 'Guangzhou'}</p>
              </div>
            </div>
            <div className="aspect-video bg-secondary/50 relative">
              {/* Premium Google Map Embed Mockup or actual iframe */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x3402f8db11244e87%3A0xc3f173f27bc4f7bc!2sGuangzhou%2C%20Guangdong%20Province%2C%20China!5e0!3m2!1sen!2ssa!4v1716123456789!5m2!1sen!2ssa" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden glass-card border border-border"
          >
            <div className="p-6 border-b border-border flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                <MapPin className="text-gold w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{isAr ? 'مكتب السعودية' : 'Saudi Office'}</h3>
                <p className="text-muted-foreground">{isAr ? 'الرياض - حي السلي' : 'Riyadh - Al Sulay'}</p>
              </div>
            </div>
            <div className="aspect-video bg-secondary/50 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x3e2f05a18a59dc3d%3A0x6b6c694a11b6d5b0!2sAs%20Sulay%2C%20Riyadh%20Saudi%20Arabia!5e0!3m2!1sen!2ssa!4v1716123456789!5m2!1sen!2ssa" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
