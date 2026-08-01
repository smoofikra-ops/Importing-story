import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Search, Plane } from 'lucide-react';

export default function NewContact() {
  const [service, setService] = useState('general');

  const renderDynamicFields = () => {
    switch (service) {
      case 'shipping':
        return (
          <>
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">نوع المنتجات المراد شحنها</label>
              <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="مثال: أجهزة إلكترونية، ملابس..." />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">عدد الكراتين التقريبي</label>
                <input type="number" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="مثال: 10" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">الوزن التقريبي</label>
                <input type="number" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="كجم" />
              </div>
            </div>
          </>
        );
      case 'sourcing':
      case 'supplier_search':
        return (
          <>
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">المنتج المطلوب</label>
              <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="وصف المنتج، مثال: أكواب ورقية مطبوعة" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">الكمية المطلوبة</label>
              <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="مثال: 500 حبة" />
            </div>
          </>
        );
      case 'inspection':
        return (
          <>
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">موقع المورد (المدينة)</label>
              <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="مدينة المصنع في الصين..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">نوع البضاعة</label>
              <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="مثال: أدوات كهربائية" />
            </div>
          </>
        );
      case 'samples':
        return (
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">تفاصيل العينة المطلوبة</label>
            <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="وصف العينة أو رقم الموديل..." />
          </div>
        );
      case 'quotation':
        return (
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">وصف طلب التسعيرة</label>
            <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="المواصفات والكمية..." />
          </div>
        );
      case 'general':
      default:
        return null;
    }
  };

  return (
    <section id="contact" className="py-16 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground leading-tight">تواصل مع نمو تاجر</h2>
            <p className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed">
              مهما كان طلبك، فريقنا جاهز لمساعدتك في تنمية تجارتك عبر خدمات لوجستية وتجارية متكاملة.
            </p>
            
            <div className="bg-secondary/5 border border-border p-6 rounded-3xl space-y-4">
              <h3 className="font-bold text-lg text-foreground">بيانات التواصل المباشر</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <span className="font-bold text-sm">SA</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">المكتب الرئيسي - الرياض</p>
                    <p className="font-bold text-foreground" dir="ltr">+966 50 000 0000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 md:p-8 rounded-[2rem] border border-white/20 shadow-xl relative"
          >
            {/* Template Frame Label */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-accent to-gold text-white px-6 py-1 rounded-full text-sm font-bold shadow-md">
              نموذج الطلب السريع
            </div>
            
            <form className="space-y-5 pt-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">نوع الخدمة المطلوبة</label>
                <select 
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground"
                >
                  <option value="shipping">شحن منتجات</option>
                  <option value="sourcing">توفير منتجات</option>
                  <option value="supplier_search">البحث عن موردين</option>
                  <option value="inspection">فحص جودة</option>
                  <option value="samples">طلب عينات</option>
                  <option value="quotation">طلب تسعيرة</option>
                  <option value="general">استفسار عام</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-foreground">الاسم</label>
                  <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="ادخل اسمك هنا..." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-foreground">رقم الجوال</label>
                  <input type="tel" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-left text-foreground" dir="ltr" placeholder="ادخل رقم الجوال هنا..." />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1.5 text-foreground">المدينة</label>
                  <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all text-foreground" placeholder="ادخل المدينة هنا..." />
                </div>
              </div>

              {renderDynamicFields()}

              <div>
                <label className="block text-sm font-medium mb-1.5 text-foreground">رسالتك / تفاصيل إضافية</label>
                <textarea rows={3} className="w-full bg-background border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:border-accent transition-all resize-none text-foreground" placeholder="أي معلومات أخرى تود إضافتها..." />
              </div>

              <button className="w-full py-4 rounded-xl bg-accent text-white font-bold text-lg btn-premium flex items-center justify-center gap-2">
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
