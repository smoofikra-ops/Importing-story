import React from 'react';
import { motion } from 'framer-motion';
import { Search, Handshake, CheckCircle, Plane, Package, ShoppingBag, Truck, MapPin, Layers, FileCheck } from 'lucide-react';

export default function NewServices() {
  const services = [
    { icon: <ShoppingBag className="w-8 h-8" />, title: "توفير المنتجات", desc: "نبحث عن المنتجات المطلوبة ونقارن الخيارات حسب السعر والجودة والكمية." },
    { icon: <Search className="w-8 h-8" />, title: "البحث عن الموردين", desc: "نبحث عن موردين ومصانع مناسبة ونراجع الخيارات المتاحة." },
    { icon: <Handshake className="w-8 h-8" />, title: "التفاوض", desc: "نتفاوض على السعر والكمية ومدة التجهيز قبل اعتماد الطلب." },
    { icon: <Package className="w-8 h-8" />, title: "شراء العينات", desc: "نساعدك في طلب عينة قبل شراء الكميات الكبيرة." },
    { icon: <CheckCircle className="w-8 h-8" />, title: "فحص المنتجات", desc: "نتأكد من المنتج والتغليف والمواصفات حسب مستوى الفحص المتفق عليه." },
    { icon: <Layers className="w-8 h-8" />, title: "تجميع الطلبات", desc: "نجمع منتجات من أكثر من مورد في شحنة واحدة متى كان ذلك ممكنًا." },
    { icon: <Plane className="w-8 h-8" />, title: "الشحن الجوي", desc: "شحن سريع واقتصادي حسب نوع الطلب." },
    { icon: <FileCheck className="w-8 h-8" />, title: "التخليص والتجهيز", desc: "نتولى إجراءات الشحنة ضمن نطاق الخدمة والعرض المعتمد." },
    { icon: <MapPin className="w-8 h-8" />, title: "التوصيل", desc: "تصل الشحنة إلى مستودع الرياض أو إلى الوجهة النهائية حسب الاتفاق." }
  ];

  return (
    <section id="services" className="py-24 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground">كل اللي تحتاجه... <br className="md:hidden" />من طلب المنتج حتى وصوله</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 rounded-2xl glass-card flex flex-col items-start hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}