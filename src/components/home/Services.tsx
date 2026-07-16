import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Handshake, ShieldCheck, Plane, Box, Truck, MapPin, PackageCheck } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export default function Services() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const services = [
    { title: isAr ? 'البحث عن موردين' : 'Sourcing', desc: isAr ? 'نجد لك أفضل المصانع في الصين.' : 'We find the best factories.', icon: Search },
    { title: isAr ? 'التفاوض' : 'Negotiation', desc: isAr ? 'نضمن لك أفضل سعر.' : 'We secure the best price.', icon: Handshake },
    { title: isAr ? 'فحص الجودة' : 'Inspection', desc: isAr ? 'نتأكد من مطابقة المواصفات.' : 'We verify quality standards.', icon: ShieldCheck },
    { title: isAr ? 'الشحن والتخليص' : 'Shipping', desc: isAr ? 'من الصين لمستودعنا بالرياض.' : 'China to Riyadh warehouse.', icon: Plane },
  ];

  const shipping = [
    { title: isAr ? 'شحن جوي سريع' : 'Air Express', desc: isAr ? 'الأسرع لاحتياجك العاجل.' : 'Fastest for urgent needs.', icon: Plane },
    { title: isAr ? 'شحن جوي اقتصادي' : 'Economy Air', desc: isAr ? 'توازن ممتاز بين السعر والوقت.' : 'Great balance of price and time.', icon: Box },
    { title: isAr ? 'شحن عينات' : 'Samples', desc: isAr ? 'للتأكد من الجودة قبل الكميات.' : 'Verify quality before bulk.', icon: PackageCheck }
  ];

  const delivery = [
    { title: isAr ? 'داخل الرياض' : 'Inside Riyadh', desc: isAr ? 'استلام من المستودع أو توصيل.' : 'Pickup from warehouse or delivery.', icon: MapPin },
    { title: isAr ? 'خارج الرياض' : 'Outside Riyadh', desc: isAr ? 'نشحنها لأي مدينة (الشحن على العميل).' : 'Ship to any city (Paid by customer).', icon: Truck },
  ];

  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <Tabs defaultValue="services" className="w-full max-w-4xl mx-auto" dir={isAr ? 'rtl' : 'ltr'}>
          <TabsList className="grid w-full grid-cols-3 h-14 bg-secondary rounded-2xl p-1 mb-8 shadow-sm">
            <TabsTrigger value="services" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-accent data-[state=active]:shadow-sm text-base text-muted-foreground">
              {isAr ? 'خدماتنا' : 'Services'}
            </TabsTrigger>
            <TabsTrigger value="shipping" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-accent data-[state=active]:shadow-sm text-base text-muted-foreground">
              {isAr ? 'طرق الشحن' : 'Shipping'}
            </TabsTrigger>
            <TabsTrigger value="delivery" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-accent data-[state=active]:shadow-sm text-base text-muted-foreground">
              {isAr ? 'التوصيل' : 'Delivery'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="services">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 md:grid-cols-2 gap-4">
              {services.map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-border hover:border-accent/50 hover:shadow-md transition-all flex flex-col items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="shipping">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {shipping.map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-border hover:border-gold/50 hover:shadow-md transition-all flex flex-col items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="delivery">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {delivery.map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-border hover:border-success/50 hover:shadow-md transition-all flex flex-col items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-success/10 flex items-center justify-center text-success">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
