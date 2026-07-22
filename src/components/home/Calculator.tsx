import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../../hooks/useSettings';
import { 
  Smartphone, Shirt, Home, Utensils, Factory, Wrench, 
  Package, Droplets, Sparkles, Watch, Gamepad2, Box,
  ChevronLeft, ChevronRight, Loader2, Plane, Search, Plus
} from 'lucide-react';

const CATEGORIES = [
  { id: 'electronics', label: 'إلكترونيات', icon: Smartphone },
  { id: 'clothes', label: 'ملابس', icon: Shirt },
  { id: 'home', label: 'أدوات منزلية', icon: Home },
  { id: 'restaurant', label: 'معدات مطاعم', icon: Utensils },
  { id: 'factory', label: 'معدات مصانع', icon: Factory },
  { id: 'spare_parts', label: 'قطع غيار', icon: Wrench },
  { id: 'plastic', label: 'بلاستيك وتغليف', icon: Package },
  { id: 'detergents', label: 'منتجات عناية', icon: Droplets },
  { id: 'beauty', label: 'منتجات تجميل', icon: Sparkles },
  { id: 'accessories', label: 'إكسسوارات', icon: Watch },
  { id: 'toys', label: 'ألعاب', icon: Gamepad2 },
  { id: 'other', label: 'منتجات أخرى', icon: Box },
];

export default function Calculator() {
  const { settings } = useSettings();
  const [step, setStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [hasCalculated, setHasCalculated] = useState(false);
  
  const [formData, setFormData] = useState({
    // Common
    path: 'ready', // 'ready' or 'source'
    name: '',
    phone: '',
    email: '',
    city: '',
    category: '',
    productName: '',
    notes: '',
    
    // Ready Path
    originCountry: 'الصين',
    cartons: '',
    length: '',
    width: '',
    height: '',
    weightPerCarton: '',
    productValue: '',
    isReady: 'yes',
    supplierCity: '',
    
    // Source Path
    quantity: '',
    budget: '',
    specs: '',
    color: '',
    size: '',
    link: '',
    acceptAlternatives: 'yes'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step === 3) {
      calculateResult();
    } else {
      setStep(s => s + 1);
    }
  };

  const handlePrev = () => {
    if (hasCalculated) {
      setHasCalculated(false);
      setStep(3);
    } else {
      setStep(s => s - 1);
    }
  };

  const calculateResult = () => {
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
      setHasCalculated(true);
    }, 1200);
  };

  // Calculations for Ready Path
  const cartons = Number(formData.cartons) || 0;
  const length = Number(formData.length) || 0;
  const width = Number(formData.width) || 0;
  const height = Number(formData.height) || 0;
  const weightPerCarton = Number(formData.weightPerCarton) || 0;

  const totalActualWeight = cartons * weightPerCarton;
  const totalVolumetricWeight = cartons * ((length * width * height) / 6000);
  const chargeableWeight = Math.max(totalActualWeight, totalVolumetricWeight);
  const estimatedCost = chargeableWeight * (settings.pricePerKg || 65);
  const MAX_AIR_CARGO_WEIGHT = 300;
  const exceedsWeightLimit = chargeableWeight > MAX_AIR_CARGO_WEIGHT;

  const getWhatsAppLink = () => {
    let text = '';
    
    if (formData.path === 'ready') {
      text = `السلام عليكم، أرغب بشحن منتجات جاهزة عن طريق منصة نمو تاجر.

👤 *بيانات العميل*
- الاسم: ${formData.name}
- الجوال: ${formData.phone}
- المدينة: ${formData.city}

📦 *المنتجات*
- التصنيف: ${CATEGORIES.find(c => c.id === formData.category)?.label || formData.category}
- المنتج: ${formData.productName}
- الجاهزية: ${formData.isReady === 'yes' ? 'جاهزة' : 'غير جاهزة'}
- مدينة المورد: ${formData.supplierCity}

📏 *تفاصيل الشحنة*
- عدد الكراتين: ${cartons}
- الأبعاد للكرتون: ${length}x${width}x${height} سم
- الوزن الفعلي للكرتون: ${weightPerCarton} كجم

⚖️ *الأوزان والتكلفة التقريبية*
- الوزن المعتمد: ${chargeableWeight.toFixed(2)} كجم
${exceedsWeightLimit ? '- ملاحظة: الشحنة تتجاوز 300 كجم وسيتم مراجعتها لتقديم أفضل حل مناسب.' : `- التكلفة التقديرية للشحن: ${estimatedCost.toFixed(2)} ريال سعودي`}

📝 *ملاحظات:* ${formData.notes}`;
    } else {
      text = `السلام عليكم، أرغب في توفير منتجات عن طريق منصة نمو تاجر.

👤 *بيانات العميل*
- الاسم: ${formData.name}
- الجوال: ${formData.phone}
- المدينة: ${formData.city}

🔍 *تفاصيل المنتج*
- التصنيف: ${CATEGORIES.find(c => c.id === formData.category)?.label || formData.category}
- اسم المنتج: ${formData.productName}
- الكمية المطلوبة: ${formData.quantity}
- الميزانية التقريبية: ${formData.budget}
- المواصفات: ${formData.specs}
- اللون/المقاس: ${formData.color} / ${formData.size}
- قبول بدائل: ${formData.acceptAlternatives === 'yes' ? 'نعم' : 'لا'}
${formData.link ? `- الرابط: ${formData.link}` : ''}

📝 *ملاحظات:* ${formData.notes}`;
    }

    const encodedText = encodeURIComponent(text);
    const phone = settings.whatsappNumber?.replace(/\D/g, '') || '966500000000';
    return `https://wa.me/${phone}?text=${encodedText}`;
  };

  const isStep1Valid = formData.name.trim().length >= 2 && formData.phone.trim().length >= 9 && formData.city.trim().length >= 2;
  const isStep2Valid = formData.category !== '' && formData.productName.trim().length > 0;
  const isStep3Valid = formData.path === 'ready' 
    ? (cartons > 0 && length > 0 && width > 0 && height > 0 && weightPerCarton > 0)
    : (formData.quantity.trim().length > 0);

  const canProceed = () => {
    if (step === 1) return isStep1Valid;
    if (step === 2) return isStep2Valid;
    if (step === 3) return isStep3Valid;
    return true;
  };

  return (
    <section id="calculator" className="py-24 relative z-10 overflow-hidden bg-secondary/5 border-y border-border">
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            حاسبة توفير وشحن المنتجات
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-2">
            احسب التكلفة أو اطلب تسعيرة لمنتجاتك بكل سهولة.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="glass-card rounded-3xl p-6 md:p-10 relative overflow-hidden border-2 border-accent/20 shadow-2xl">
            {/* Template Frame Label */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-accent text-white px-6 py-1 rounded-b-xl text-sm font-bold shadow-md z-10">
              نموذج حاسبة الشحن
            </div>
            
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className={`text-sm font-medium ${step >= 1 || hasCalculated || isCalculating ? 'text-accent' : 'text-muted-foreground transition-colors'}`}>البيانات</span>
                <span className={`text-sm font-medium ${step >= 2 || hasCalculated || isCalculating ? 'text-accent' : 'text-muted-foreground transition-colors'}`}>المنتج</span>
                <span className={`text-sm font-medium ${step >= 3 || hasCalculated || isCalculating ? 'text-accent' : 'text-muted-foreground transition-colors'}`}>التفاصيل</span>
                <span className={`text-sm font-medium ${hasCalculated ? 'text-accent' : 'text-muted-foreground transition-colors'}`}>النتيجة</span>
              </div>
              <div className="h-2 bg-secondary/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-accent to-gold"
                  initial={{ width: '25%' }}
                  animate={{ width: `${((hasCalculated ? 4 : (isCalculating ? 3.5 : step)) / 4) * 100}%` }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {isCalculating ? (
                <motion.div
                  key="calculating"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="flex flex-col items-center justify-center py-20"
                >
                  <Loader2 className="w-16 h-16 text-accent animate-spin mb-6" />
                  <h3 className="text-2xl font-bold animate-pulse text-foreground">جاري تجهيز طلبك...</h3>
                </motion.div>
              ) : hasCalculated ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div className="text-center">
                    <h3 className="text-3xl font-bold mb-2 text-foreground">النتيجة التقريبية</h3>
                    <p className="text-muted-foreground">تفاصيل طلبك جاهزة للإرسال</p>
                  </div>

                  {formData.path === 'ready' ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-background border border-border rounded-2xl p-6 space-y-4">
                        <div className="flex justify-between items-center border-b border-border pb-4">
                          <span className="text-muted-foreground">الوزن الفعلي الإجمالي</span>
                          <span className="font-mono text-xl text-foreground">{totalActualWeight.toFixed(2)} KG</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-border pb-4">
                          <span className="text-muted-foreground">الوزن الحجمي الإجمالي</span>
                          <span className="font-mono text-xl text-foreground">{totalVolumetricWeight.toFixed(2)} KG</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-border pb-4">
                          <span className="text-muted-foreground">الوزن المعتمد للتسعير</span>
                          <span className="font-mono text-xl font-bold text-foreground">{chargeableWeight.toFixed(2)} KG</span>
                        </div>
                      </div>

                      <div className="bg-accent/10 border border-accent/20 rounded-2xl p-6 flex flex-col justify-center items-center text-center">
                        {exceedsWeightLimit ? (
                          <>
                            <span className="text-foreground font-medium block mb-2">تجاوز الحد الأقصى للشحن الجوي السريع</span>
                            <div className="flex items-center justify-center gap-2 mt-2">
                              <span className="text-xl text-accent font-bold">سيقوم فريقنا بمراجعة طلبك وإرسال أفضل حل مناسب.</span>
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="text-foreground font-medium block mb-2">التكلفة التقديرية للشحن</span>
                            <div className="flex items-baseline justify-center gap-2">
                              <NumberCounter value={estimatedCost} />
                              <span className="text-xl text-accent font-bold">ريال</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
                              التكلفة تقديرية ولا تشمل قيمة الشراء أو الفحص أو التوصيل الداخلي. السعر النهائي يوضح في عرض السعر.
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-accent/10 border border-accent/20 rounded-2xl p-10 text-center">
                      <Search className="w-16 h-16 text-accent mx-auto mb-4" />
                      <h4 className="text-2xl font-bold text-foreground mb-2">طلبك جاهز للمراجعة</h4>
                      <p className="text-muted-foreground text-lg mb-6">
                        سوف يراجع فريقنا مواصفات المنتج والكمية ويبحث عن أفضل الخيارات، ثم نرسل لك عرضًا يشمل قيمة المنتجات والخدمات والشحن.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button
                      onClick={handlePrev}
                      className="px-6 py-4 rounded-xl border border-border hover:bg-secondary/10 text-foreground transition-colors font-bold"
                    >
                      تعديل البيانات
                    </button>
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-6 py-4 rounded-xl bg-accent text-white font-bold text-lg text-center shadow-lg hover:shadow-xl transition-shadow"
                    >
                      أرسل الطلب للحصول على عرض السعر
                    </a>
                  </div>
                </motion.div>
              ) : step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <h3 className="text-xl font-bold mb-4 text-center text-foreground">وش تحتاج؟</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div
                        onClick={() => setFormData({ ...formData, path: 'ready' })}
                        className={`cursor-pointer border-2 rounded-2xl p-6 flex flex-col items-center text-center transition-all ${
                          formData.path === 'ready' 
                            ? 'border-accent bg-accent/5' 
                            : 'border-border bg-background hover:border-accent/50'
                        }`}
                      >
                        <Plane className={`w-10 h-10 mb-4 ${formData.path === 'ready' ? 'text-accent' : 'text-muted-foreground'}`} />
                        <span className="font-bold text-lg text-foreground mb-2">لدي منتجات جاهزة</span>
                        <span className="text-sm text-muted-foreground">أريد شحنها إلى السعودية</span>
                      </div>
                      <div
                        onClick={() => setFormData({ ...formData, path: 'source' })}
                        className={`cursor-pointer border-2 rounded-2xl p-6 flex flex-col items-center text-center transition-all ${
                          formData.path === 'source' 
                            ? 'border-accent bg-accent/5' 
                            : 'border-border bg-background hover:border-accent/50'
                        }`}
                      >
                        <Search className={`w-10 h-10 mb-4 ${formData.path === 'source' ? 'text-accent' : 'text-muted-foreground'}`} />
                        <span className="font-bold text-lg text-foreground mb-2">توفير وشحن</span>
                        <span className="text-sm text-muted-foreground">أريدكم توفرون المنتجات لي</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">الاسم</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">رقم الجوال</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-left text-foreground"
                        dir="ltr"
                        placeholder="05XXXXXXXX"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">المدينة</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-foreground"
                    />
                  </div>
                </motion.div>
              ) : step === 2 ? (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <label className="block text-lg font-bold mb-4 text-foreground">التصنيف</label>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                      {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const isSelected = formData.category === cat.id;
                        return (
                          <div
                            key={cat.id}
                            onClick={() => setFormData({ ...formData, category: cat.id })}
                            className={`cursor-pointer border rounded-2xl p-3 flex flex-col items-center text-center transition-all ${
                              isSelected 
                                ? 'border-accent bg-accent/10 text-accent' 
                                : 'border-border bg-background text-muted-foreground hover:border-accent/50 hover:text-foreground'
                            }`}
                          >
                            <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-accent' : 'opacity-70'}`} />
                            <span className="text-xs font-medium">{cat.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">اسم المنتج أو وصف مختصر</label>
                    <input
                      type="text"
                      name="productName"
                      value={formData.productName}
                      onChange={handleChange}
                      placeholder="مثال: أكواب ورقية مطبوعة، أجهزة كهربائية..."
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-foreground"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {formData.path === 'ready' ? (
                    <>
                      <div className="bg-secondary/10 border border-border rounded-2xl p-6 mb-6">
                        <label className="block text-sm font-medium mb-2 text-foreground">عدد الكراتين الكلي</label>
                        <input
                          type="number"
                          name="cartons"
                          min="1"
                          value={formData.cartons}
                          onChange={handleChange}
                          className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-xl font-mono text-foreground"
                          placeholder="مثال: 10"
                        />
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">طول الكرتون (سم)</label>
                          <input type="number" name="length" min="1" value={formData.length} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-mono text-foreground" placeholder="L" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">عرض الكرتون (سم)</label>
                          <input type="number" name="width" min="1" value={formData.width} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-mono text-foreground" placeholder="W" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">الارتفاع (سم)</label>
                          <input type="number" name="height" min="1" value={formData.height} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-mono text-foreground" placeholder="H" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">الوزن الفعلي للكرتون الواحد (كجم)</label>
                        <input type="number" name="weightPerCarton" min="0.1" step="0.1" value={formData.weightPerCarton} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-mono text-foreground" placeholder="مثال: 15" />
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">هل المنتجات جاهزة بالكامل؟</label>
                          <select name="isReady" value={formData.isReady} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground">
                            <option value="yes">نعم، جاهزة للشحن</option>
                            <option value="no">لا، ما زالت قيد التجهيز</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">مدينة المورد (إن عرفت)</label>
                          <input type="text" name="supplierCity" value={formData.supplierCity} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground" placeholder="Guangzhou, Shenzhen..." />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">الكمية المطلوبة</label>
                          <input type="text" name="quantity" value={formData.quantity} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground" placeholder="مثال: 500 حبة، 2 طن..." />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2 text-foreground">الميزانية التقريبية</label>
                          <input type="text" name="budget" value={formData.budget} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground" placeholder="مثال: 10,000 ريال" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">المواصفات المطلوبة</label>
                        <textarea name="specs" value={formData.specs} onChange={handleChange} rows={3} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground resize-none" placeholder="اكتب أي مواصفات فنية أو تفاصيل هامة..." />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">رابط لمنتج مشابه (اختياري)</label>
                        <input type="url" name="link" value={formData.link} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground text-left" dir="ltr" placeholder="https://..." />
                      </div>
                    </>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">ملاحظات إضافية</label>
                    <textarea name="notes" value={formData.notes} onChange={handleChange} rows={2} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-foreground resize-none" placeholder="أي تفاصيل أخرى..." />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            {!hasCalculated && !isCalculating && (
              <div className="flex justify-between mt-10 pt-6 border-t border-border">
                <button
                  onClick={handlePrev}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
                    step === 1 ? 'opacity-0 pointer-events-none' : 'hover:bg-secondary/10 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <ChevronRight className="w-5 h-5" />
                  السابق
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
                    canProceed() 
                      ? 'bg-accent text-white hover:bg-accent/90' 
                      : 'bg-secondary/20 text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  {step === 3 ? (formData.path === 'ready' ? 'احسب التكلفة' : 'إنهاء الطلب') : 'التالي'}
                  {step !== 3 && <ChevronLeft className="w-5 h-5" />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function NumberCounter({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return <span className="text-4xl md:text-5xl font-black tracking-tighter text-foreground">{Math.round(displayValue).toLocaleString()}</span>;
}
