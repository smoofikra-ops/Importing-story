import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Package, CheckCircle2, Clock, Truck, MapPin } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

export default function Tracking() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<null | 'found'>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber) return;
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      setResult('found');
    }, 1500);
  };

  const statuses = [
    { label: isAr ? 'تم استلام الطلب' : 'Order Received', date: '2023-10-01 10:00', icon: Package, done: true },
    { label: isAr ? 'بانتظار المورد' : 'Waiting for Supplier', date: '2023-10-02 14:30', icon: Clock, done: true },
    { label: isAr ? 'تم الفحص' : 'Inspected', date: '2023-10-05 09:15', icon: CheckCircle2, done: true },
    { label: isAr ? 'تم التغليف' : 'Packaged', date: '2023-10-06 11:00', icon: Package, done: true },
    { label: isAr ? 'تم الشحن' : 'Shipped', date: '2023-10-07 18:00', icon: Truck, done: true },
    { label: isAr ? 'وصلت الرياض' : 'Arrived in Riyadh', date: '2023-10-15 08:00', icon: MapPin, done: false },
    { label: isAr ? 'جاهزة للاستلام' : 'Ready for Pickup', date: '', icon: Package, done: false },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">{isAr ? 'تتبع شحنتك' : 'Track Your Shipment'}</h1>
          <p className="text-muted-foreground">{isAr ? 'أدخل رقم الشحنة أو رقم الجوال لمعرفة حالة طلبك.' : 'Enter your tracking number or phone number to see your order status.'}</p>
        </div>

        <div className="glass-card p-6 md:p-8 rounded-3xl mb-12">
          <form onSubmit={handleSearch} className="flex gap-4">
            <input 
              placeholder={isAr ? 'رقم الشحنة أو الجوال' : 'Tracking or Phone Number'}
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="flex-1 bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground text-lg"
            />
            <button type="submit" disabled={isSearching} className="px-8 rounded-xl bg-accent text-white font-bold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              {isAr ? 'تتبع' : 'Track'}
            </button>
          </form>
        </div>

        {isSearching && (
          <div className="text-center text-muted-foreground py-12">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="inline-block mb-4">
              <Search className="w-8 h-8 text-accent" />
            </motion.div>
            <p>{isAr ? 'جاري البحث...' : 'Searching...'}</p>
          </div>
        )}

        {result === 'found' && !isSearching && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 md:p-10 rounded-3xl relative overflow-hidden">
            <h3 className="text-2xl font-bold mb-8 border-b border-border pb-4 text-foreground">
              {isAr ? 'حالة الشحنة:' : 'Shipment Status:'} <span className="text-accent ml-2" dir="ltr">{trackingNumber}</span>
            </h3>
            
            <div className="relative pl-4 md:pl-0">
              {/* Timeline Line */}
              <div className="absolute right-8 md:right-auto md:left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>
              
              <div className="space-y-8 relative">
                {statuses.map((status, idx) => (
                  <div key={idx} className={`flex items-start gap-6 ${status.done ? 'opacity-100' : 'opacity-40'}`}>
                    <div className={`w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center border-2 z-10 transition-colors ${status.done ? 'bg-accent/10 border-accent text-accent' : 'bg-background border-border text-muted-foreground'}`}>
                      <status.icon className="w-8 h-8" />
                    </div>
                    <div className="pt-3">
                      <h4 className="text-lg font-bold text-foreground">{status.label}</h4>
                      {status.date && <p className="text-muted-foreground text-sm mt-1" dir="ltr">{status.date}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
