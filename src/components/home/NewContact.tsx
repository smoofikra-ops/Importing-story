import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Search, Plane } from 'lucide-react';

export default function NewContact() {
  const [service, setService] = useState('shipping');

  return (
    <section id="contact" className="py-24 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">جاهز تبدأ استيرادك؟</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              أرسل تفاصيل طلبك، وسيقوم فريقنا بالتواصل معك ومراجعة المنتجات وإعداد عرض سعر مناسب لاحتياجاتك.
            </p>
            
            <div className="bg-secondary/5 border border-border p-8 rounded-3xl space-y-6">
              <h3 className="font-bold text-xl text-foreground">بيانات التواصل المباشر</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <span className="font-bold">SA</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">المكتب الرئيسي - الرياض</p>
                    <p className="font-bold text-foreground" dir="ltr">+966 50 000 0000</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-foreground">
                    <span className="font-bold">CN</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">مكتب الصين</p>
                    <p className="font-bold text-foreground" dir="ltr">+86 130 0000 0000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10 rounded-3xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div
                  onClick={() => setService('shipping')}
                  className={`cursor-pointer border-2 rounded-2xl p-4 flex flex-col items-center text-center transition-all ${
                    service === 'shipping' 
                      ? 'border-accent bg-accent/5' 
                      : 'border-border bg-background hover:border-accent/50'
                  }`}
                >
                  <Plane className={`w-6 h-6 mb-2 ${service === 'shipping' ? 'text-accent' : 'text-muted-foreground'}`} />
                  <span className="font-bold text-sm text-foreground">شحن منتجات</span>
                </div>
                <div
                  onClick={() => setService('sourcing')}
                  className={`cursor-pointer border-2 rounded-2xl p-4 flex flex-col items-center text-center transition-all ${
                    service === 'sourcing' 
                      ? 'border-accent bg-accent/5' 
                      : 'border-border bg-background hover:border-accent/50'
                  }`}
                >
                  <Search className={`w-6 h-6 mb-2 ${service === 'sourcing' ? 'text-accent' : 'text-muted-foreground'}`} />
                  <span className="font-bold text-sm text-foreground">توفير منتجات</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">الاسم</label>
                  <input 
                    type="text" 
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-foreground"
                    placeholder="اسمك الكريم"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">رقم الجوال</label>
                  <input 
                    type="tel" 
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-left text-foreground"
                    dir="ltr"
                    placeholder="05X XXX XXXX"
                  />
                </div>
              </div>

              {service === 'shipping' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">نوع المنتجات المراد شحنها</label>
                    <input 
                      type="text" 
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-all text-foreground"
                      placeholder="مثال: أجهزة إلكترونية، ملابس..."
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">عدد الكراتين التقريبي</label>
                      <input type="number" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="مثال: 10" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">الوزن التقريبي</label>
                      <input type="number" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="كجم" />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">المنتج المطلوب توفيره</label>
                    <input 
                      type="text" 
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-all text-foreground"
                      placeholder="وصف المنتج، مثال: أكواب ورقية مطبوعة"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">الكمية المطلوبة</label>
                    <input 
                      type="text" 
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-all text-foreground"
                      placeholder="مثال: 500 حبة"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">تفاصيل إضافية</label>
                <textarea 
                  rows={4}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none text-foreground"
                  placeholder="أي معلومات أخرى تود إضافتها..."
                />
              </div>

              <button className="w-full py-4 rounded-xl bg-accent text-white font-bold text-lg hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 shadow-lg">
                <Send className="w-5 h-5" />
                أرسل الطلب
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
