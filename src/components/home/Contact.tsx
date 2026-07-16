import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-20 relative z-10 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('contact.title')}</h2>
              <p className="text-muted-foreground text-lg">
                {isAr ? 'فريقنا متواجد للرد على استفساراتك وتقديم أفضل الحلول اللوجستية.' : 'Our team is available to answer your inquiries and provide the best logistics solutions.'}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center border border-border">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('contact.saudiNumber')}</p>
                  <p className="font-medium text-lg" dir="ltr">+966 5X XXX XXXX</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center border border-border">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('contact.chinaNumber')}</p>
                  <p className="font-medium text-lg" dir="ltr">+86 XXX XXXX XXXX</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center border border-border">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">البريد الإلكتروني</p>
                  <p className="font-medium text-lg">info@alshuhaili.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center border border-border">
                  <Clock className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('contact.workingHours')}</p>
                  <p className="font-medium text-lg">
                    {isAr ? 'الأحد - الخميس: 9 ص - 6 م' : 'Sunday - Thursday: 9 AM - 6 PM'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-medium">{isAr ? 'الاسم' : 'Name'}</label>
                <Input placeholder={isAr ? 'اسمك الكريم' : 'Your Name'} className="bg-primary/50 border-border" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{isAr ? 'رقم الجوال' : 'Phone'}</label>
                <Input placeholder="05xxxxxxxx" className="bg-primary/50 border-border text-left" dir="ltr" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{isAr ? 'الرسالة' : 'Message'}</label>
                <Textarea placeholder={isAr ? 'كيف نقدر نخدمك؟' : 'How can we help?'} className="bg-primary/50 border-border min-h-[120px]" />
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 mt-4" size="lg">
                {isAr ? 'إرسال الرسالة' : 'Send Message'}
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
