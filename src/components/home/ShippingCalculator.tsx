import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation, animate } from 'framer-motion';
import { Calculator, ArrowRight, Loader2, CheckCircle2, Package, Smartphone, Shirt, Home, Utensils, Wrench, Settings, Search, Droplet, Sparkles, Watch, Gamepad, Grid, MoreHorizontal, MessageSquare } from 'lucide-react';
import { useSettings } from '../../hooks/useSettings';

const CATEGORIES = [
  { id: 'electronics', name: 'إلكترونيات', icon: Smartphone },
  { id: 'clothing', name: 'ملابس', icon: Shirt },
  { id: 'home', name: 'أدوات منزلية', icon: Home },
  { id: 'restaurants', name: 'معدات مطاعم', icon: Utensils },
  { id: 'factories', name: 'معدات مصانع', icon: Wrench },
  { id: 'parts', name: 'قطع غيار', icon: Settings },
  { id: 'plastic', name: 'بلاستيك وتغليف', icon: Package },
  { id: 'cleaners', name: 'منظفات', icon: Droplet },
  { id: 'beauty', name: 'منتجات تجميل', icon: Sparkles },
  { id: 'accessories', name: 'إكسسوارات', icon: Watch },
  { id: 'toys', name: 'ألعاب', icon: Gamepad },
  { id: 'other', name: 'منتجات أخرى', icon: Grid },
];

function AnimatedNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate(v) {
        setDisplayValue(Number(v.toFixed(0)));
      }
    });
    return controls.stop;
  }, [value]);

  return <>{displayValue.toLocaleString()}</>;
}

export default function ShippingCalculator() {
  const { settings } = useSettings();
  const [step, setStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    serviceType: 'شحن فقط',
    category: '',
    cartons: 1,
    length: 0,
    width: 0,
    height: 0,
    actualWeightPerCarton: 0,
  });

  // Calculated State
  const [calcResult, setCalcResult] = useState({
    totalActual: 0,
    totalVolumetric: 0,
    chargeableWeight: 0,
    estimatedCost: 0,
    exceedsLimit: false,
  });

  useEffect(() => {
    // Auto calculate
    const { cartons, length, width, height, actualWeightPerCarton } = formData;
    if (cartons > 0 && length > 0 && width > 0 && height > 0 && actualWeightPerCarton > 0) {
      const volWeightPerCarton = (length * width * height) / 6000;
      const totalVolumetric = volWeightPerCarton * cartons;
      const totalActual = actualWeightPerCarton * cartons;
      const chargeableWeight = Math.max(totalActual, totalVolumetric);
      const exceedsLimit = chargeableWeight > settings.maxAirWeight;
      const estimatedCost = chargeableWeight * settings.pricePerKg;

      setCalcResult({
        totalActual: Number(totalActual.toFixed(2)),
        totalVolumetric: Number(totalVolumetric.toFixed(2)),
        chargeableWeight: Number(chargeableWeight.toFixed(2)),
        estimatedCost: Number(estimatedCost.toFixed(2)),
        exceedsLimit,
      });
    }
  }, [formData, settings]);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsCalculating(true);
      setShowResult(false);
      setTimeout(() => {
        setIsCalculating(false);
        setShowResult(true);
      }, 1000);
    }
  };

  const handleWhatsApp = () => {
    const text = `السلام عليكم،
أرغب بالحصول على عرض سعر لشحنة من الصين.

الاسم: ${formData.name}
الجوال: ${formData.phone}
المدينة: ${formData.city}
نوع الخدمة: ${formData.serviceType}
نوع المنتجات: ${CATEGORIES.find(c => c.id === formData.category)?.name || 'غير محدد'}

عدد الكراتين: ${formData.cartons}
الأبعاد للكرتون: ${formData.length}x${formData.width}x${formData.height} سم
الوزن الفعلي: ${calcResult.totalActual} كجم
الوزن الحجمي: ${calcResult.totalVolumetric} كجم
الوزن المعتمد: ${calcResult.chargeableWeight} كجم
التكلفة التقديرية: ${calcResult.exceedsLimit ? 'تتطلب مراجعة (شحنة كبيرة)' : calcResult.estimatedCost + ' ريال'}

وشكرًا لكم.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${settings.whatsappNumber.replace('+', '')}?text=${encoded}`, '_blank');
  };

  return (
    <section id="calculator" className="py-24 relative z-10 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-accent to-gold">
            احسب تكلفة الشحن من الصين إلى السعودية
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl">
            أدخل بيانات شحنتك بشكل تقريبي، وسنحسب لك تكلفة الشحن الجوي التقديرية خلال ثوانٍ.
          </p>
          <p className="text-sm text-accent/80 mt-2 font-medium">
            *هذه الحاسبة تعطي تكلفة تقريبية فقط، وسيتم تأكيد السعر النهائي بعد مراجعة فريقنا.*
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 md:p-10 shadow-2xl border border-white/10 relative overflow-hidden backdrop-blur-xl bg-slate-900/60">
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute left-0 right-0 top-1/2 h-1 bg-white/10 -z-10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-accent to-gold"
                initial={{ width: '0%' }}
                animate={{ width: `${((step - 1) / 2) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            {[1, 2, 3].map((num) => (
              <div 
                key={num} 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-500 ${step >= num ? 'bg-gradient-to-r from-accent to-gold text-white shadow-[0_0_15px_rgba(0,102,204,0.5)]' : 'bg-slate-800 text-muted-foreground border border-white/10'}`}
              >
                {step > num ? <CheckCircle2 className="w-6 h-6" /> : num}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold mb-6 text-white/90">بيانات العميل</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">الاسم</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30"
                      placeholder="محمد أحمد"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">رقم الجوال</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30 text-left"
                      dir="ltr"
                      placeholder="050 000 0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">المدينة</label>
                    <input 
                      type="text" 
                      value={formData.city}
                      onChange={e => setFormData({...formData, city: e.target.value})}
                      className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30"
                      placeholder="الرياض"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">نوع الخدمة</label>
                    <div className="flex gap-4">
                      {['شحن فقط', 'استيراد كامل'].map(type => (
                        <button
                          key={type}
                          onClick={() => setFormData({...formData, serviceType: type})}
                          className={`flex-1 py-3 rounded-xl border transition-all ${formData.serviceType === type ? 'bg-accent/20 border-accent text-accent font-bold' : 'bg-slate-950/50 border-white/10 text-white/70 hover:bg-white/5'}`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-6 flex justify-end">
                  <button 
                    onClick={handleNext}
                    disabled={!formData.name || !formData.phone || !formData.city}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-accent to-gold text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    التالي
                    <ArrowRight className="w-5 h-5 rotate-180" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-2xl font-bold mb-6 text-white/90">نوع المنتجات</h3>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                  {CATEGORIES.map(cat => {
                    const Icon = cat.icon;
                    const isSelected = formData.category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setFormData({...formData, category: cat.id})}
                        className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${isSelected ? 'bg-accent/20 border-accent shadow-[0_0_15px_rgba(0,102,204,0.3)]' : 'bg-slate-950/50 border-white/10 hover:bg-white/5 hover:border-white/20'}`}
                      >
                        <Icon className={`w-8 h-8 ${isSelected ? 'text-accent' : 'text-white/60'}`} />
                        <span className={`text-xs md:text-sm font-medium ${isSelected ? 'text-white' : 'text-white/70'}`}>{cat.name}</span>
                      </button>
                    )
                  })}
                </div>
                <div className="pt-8 flex justify-between">
                  <button 
                    onClick={() => setStep(1)}
                    className="px-8 py-3 rounded-xl bg-white/5 text-white font-bold hover:bg-white/10 transition-colors"
                  >
                    السابق
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!formData.category}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-accent to-gold text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    التالي
                    <ArrowRight className="w-5 h-5 rotate-180" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && !isCalculating && !showResult && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-2xl font-bold mb-6 text-white/90">بيانات الشحنة</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">عدد الكراتين</label>
                    <input 
                      type="number" 
                      min="1"
                      value={formData.cartons || ''}
                      onChange={e => setFormData({...formData, cartons: Number(e.target.value)})}
                      className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/70">الوزن الفعلي للكرتون الواحد (كجم)</label>
                    <input 
                      type="number" 
                      min="0"
                      value={formData.actualWeightPerCarton || ''}
                      onChange={e => setFormData({...formData, actualWeightPerCarton: Number(e.target.value)})}
                      className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30"
                    />
                  </div>
                  <div className="md:col-span-2 grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white/70">الطول (سم)</label>
                      <input 
                        type="number" 
                        min="0"
                        value={formData.length || ''}
                        onChange={e => setFormData({...formData, length: Number(e.target.value)})}
                        className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white/70">العرض (سم)</label>
                      <input 
                        type="number" 
                        min="0"
                        value={formData.width || ''}
                        onChange={e => setFormData({...formData, width: Number(e.target.value)})}
                        className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white/70">الارتفاع (سم)</label>
                      <input 
                        type="number" 
                        min="0"
                        value={formData.height || ''}
                        onChange={e => setFormData({...formData, height: Number(e.target.value)})}
                        className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-white/30"
                      />
                    </div>
                  </div>
                </div>
                <div className="pt-8 flex justify-between">
                  <button 
                    onClick={() => setStep(2)}
                    className="px-8 py-3 rounded-xl bg-white/5 text-white font-bold hover:bg-white/10 transition-colors"
                  >
                    السابق
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!formData.cartons || !formData.length || !formData.width || !formData.height || !formData.actualWeightPerCarton}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-accent to-gold text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-[0_0_20px_rgba(0,102,204,0.4)]"
                  >
                    احسب التكلفة
                    <Calculator className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {isCalculating && (
              <motion.div
                key="calculating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 flex flex-col items-center justify-center text-center space-y-4"
              >
                <Loader2 className="w-16 h-16 text-accent animate-spin" />
                <h3 className="text-2xl font-bold text-white">جاري الحساب...</h3>
                <p className="text-white/60">نقوم بمقارنة الوزن الفعلي مع الوزن الحجمي لتحديد أفضل سعر.</p>
              </motion.div>
            )}

            {showResult && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h3 className="text-3xl font-bold mb-2 text-white">نتيجة التسعير التقديرية</h3>
                </div>

                <div className="bg-slate-950/50 rounded-2xl p-6 border border-white/5">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 pb-6 border-b border-white/5">
                    <div className="text-center">
                      <p className="text-sm text-white/50 mb-1">الوزن الفعلي</p>
                      <p className="text-xl font-mono font-bold text-white"><AnimatedNumber value={calcResult.totalActual} /> KG</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-white/50 mb-1">الوزن الحجمي</p>
                      <p className="text-xl font-mono font-bold text-white"><AnimatedNumber value={calcResult.totalVolumetric} /> KG</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-white/50 mb-1">الوزن المعتمد</p>
                      <p className="text-xl font-mono font-bold text-accent"><AnimatedNumber value={calcResult.chargeableWeight} /> KG</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-white/50 mb-1">سعر الكيلو</p>
                      <p className="text-xl font-mono font-bold text-gold"><AnimatedNumber value={settings.pricePerKg} /> ريال</p>
                    </div>
                  </div>

                  <div className="text-center pt-4">
                    <p className="text-lg text-white/70 mb-2">التكلفة التقديرية الشاملة</p>
                    {calcResult.exceedsLimit ? (
                      <div className="bg-amber-500/10 text-amber-400 p-4 rounded-xl border border-amber-500/20 max-w-lg mx-auto">
                        <p className="font-bold text-lg mb-1">يبدو أن هذه الشحنة أكبر من الشحن الجوي المعتاد.</p>
                        <p className="text-sm">سيقوم فريقنا بمراجعة التفاصيل والتواصل معك بأفضل حل مناسب.</p>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="text-5xl md:text-7xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 drop-shadow-lg"
                      >
                        <AnimatedNumber value={calcResult.estimatedCost} /> <span className="text-2xl md:text-3xl text-white/50">ريال</span>
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="bg-accent/10 border border-accent/20 rounded-2xl p-6 text-sm text-white/80 leading-relaxed">
                  <h4 className="font-bold text-accent mb-2 text-lg">كيف يتم احتساب السعر؟</h4>
                  <p>يتم احتساب تكلفة الشحن على الوزن الأعلى بين الوزن الفعلي والوزن الحجمي، وهو النظام المعتمد لدى جميع شركات الشحن الجوي عالمياً لضمان التسعير العادل بناءً على المساحة التي تشغلها الشحنة في الطائرة.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-4 pt-4">
                  <button 
                    onClick={() => {
                      setStep(1);
                      setShowResult(false);
                    }}
                    className="px-8 py-4 rounded-xl bg-white/5 text-white font-bold hover:bg-white/10 transition-colors md:w-1/3"
                  >
                    حساب شحنة أخرى
                  </button>
                  <button 
                    onClick={handleWhatsApp}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(37,211,102,0.4)] md:w-2/3 text-lg"
                  >
                    <MessageSquare className="w-6 h-6" />
                    احصل على عرض السعر النهائي
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
