import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Truck, CreditCard, LifeBuoy, Bell, LogOut, FileText } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('shipments');

  const tabs = [
    { id: 'shipments', label: 'شحناتي', icon: Truck },
    { id: 'orders', label: 'طلبات التوفير', icon: Package },
    { id: 'payments', label: 'المدفوعات', icon: CreditCard },
    { id: 'support', label: 'الدعم الفني', icon: LifeBuoy },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">حسابي في نمو تاجر</h1>
            <p className="text-muted-foreground text-lg">أهلاً بك، عبدالمجيد. لوحة تحكمك جاهزة.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-12 h-12 rounded-full bg-secondary/10 border border-border flex items-center justify-center text-foreground hover:bg-secondary/20 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="px-6 py-3 rounded-full bg-destructive/10 text-destructive font-medium hover:bg-destructive/20 transition-colors flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              تسجيل خروج
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-3 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-6 py-4 rounded-xl transition-all font-medium text-lg ${
                    isActive 
                      ? 'bg-accent text-white shadow-lg' 
                      : 'bg-transparent text-muted-foreground hover:bg-secondary/10 hover:text-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="md:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="glass-card rounded-3xl p-8 min-h-[500px]"
              >
                {activeTab === 'shipments' && (
                  <div>
                    <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
                      <h2 className="text-2xl font-bold text-foreground">شحناتي الحالية</h2>
                      <a href="/tracking" className="text-accent font-medium text-sm hover:underline">تتبع شحنة أخرى</a>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-background border border-border rounded-2xl p-6 flex flex-col md:flex-row justify-between md:items-center gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                            <Truck className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-foreground mb-1">شحنة ملابس صيفية</h3>
                            <p className="text-sm text-muted-foreground" dir="ltr">#TRK-849201</p>
                          </div>
                        </div>
                        <div className="flex-1 max-w-sm w-full mx-auto md:mx-0 px-4">
                          <div className="flex justify-between text-xs font-medium mb-2">
                            <span className="text-accent">تم الشحن</span>
                            <span className="text-muted-foreground">الوصول: 2026-08-01</span>
                          </div>
                          <div className="h-2 bg-secondary/20 rounded-full overflow-hidden">
                            <div className="h-full bg-accent w-[60%]"></div>
                          </div>
                        </div>
                        <a href="/tracking" className="px-6 py-2 rounded-xl bg-accent text-white font-medium text-center">التفاصيل</a>
                      </div>

                      <div className="bg-background border border-border rounded-2xl p-6 flex flex-col md:flex-row justify-between md:items-center gap-4 opacity-70">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full bg-success/10 flex items-center justify-center text-success shrink-0">
                            <Package className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-foreground mb-1">أدوات منزلية</h3>
                            <p className="text-sm text-muted-foreground" dir="ltr">#TRK-771120</p>
                          </div>
                        </div>
                        <div className="flex-1 max-w-sm w-full mx-auto md:mx-0 px-4">
                          <div className="flex justify-between text-xs font-medium mb-2">
                            <span className="text-success">مكتملة</span>
                            <span className="text-muted-foreground">الوصول: 2026-06-15</span>
                          </div>
                          <div className="h-2 bg-success/20 rounded-full overflow-hidden">
                            <div className="h-full bg-success w-[100%]"></div>
                          </div>
                        </div>
                        <button disabled className="px-6 py-2 rounded-xl bg-secondary/10 text-muted-foreground font-medium text-center cursor-not-allowed">مكتملة</button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div>
                    <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
                      <h2 className="text-2xl font-bold text-foreground">طلبات التوفير (Sourcing)</h2>
                      <a href="/#calculator" className="text-accent font-medium text-sm hover:underline">طلب جديد</a>
                    </div>
                    
                    <div className="text-center py-20 text-muted-foreground">
                      <FileText className="w-16 h-16 mx-auto mb-4 opacity-20" />
                      <p className="text-lg">لا توجد طلبات توفير نشطة حالياً.</p>
                      <a href="/#calculator" className="inline-block mt-4 px-6 py-3 rounded-xl bg-accent/10 text-accent font-bold hover:bg-accent/20 transition-colors">
                        ابحث عن منتج جديد
                      </a>
                    </div>
                  </div>
                )}

                {activeTab === 'payments' && (
                  <div>
                    <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
                      <h2 className="text-2xl font-bold text-foreground">سجل المدفوعات والفواتير</h2>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success">
                            <CreditCard className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-foreground">فاتورة شحن #TRK-849201</p>
                            <p className="text-sm text-muted-foreground">2026-07-15</p>
                          </div>
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-lg text-foreground">1,250 SAR</p>
                          <p className="text-xs text-success font-medium">مدفوع</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'support' && (
                  <div>
                    <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
                      <h2 className="text-2xl font-bold text-foreground">الدعم الفني</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-accent/5 border border-accent/20 rounded-2xl text-center">
                        <LifeBuoy className="w-12 h-12 text-accent mx-auto mb-4" />
                        <h3 className="font-bold text-lg mb-2 text-foreground">تحتاج مساعدة فورية؟</h3>
                        <p className="text-muted-foreground text-sm mb-6">تواصل معنا عبر الواتساب وسنقوم بالرد عليك في أسرع وقت ممكن.</p>
                        <a href="https://wa.me/966500000000" className="block w-full py-3 rounded-xl bg-accent text-white font-bold">محادثة واتساب</a>
                      </div>
                      <div className="p-6 bg-background border border-border rounded-2xl text-center">
                        <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="font-bold text-lg mb-2 text-foreground">تذاكر الدعم السابقة</h3>
                        <p className="text-muted-foreground text-sm mb-6">لا توجد لديك أي تذاكر دعم مفتوحة حالياً.</p>
                        <button className="w-full py-3 rounded-xl border border-border text-foreground font-bold hover:bg-secondary/10">إنشاء تذكرة جديدة</button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
