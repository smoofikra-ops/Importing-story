import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../i18n';
import { Settings, Save, TrendingUp, PackageSearch, MessageSquare, Type } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { useSettings } from '../hooks/useSettings';

export default function Admin() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  
  const { settings, saveSettings } = useSettings();
  const [localSettings, setLocalSettings] = useState(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSave = () => {
    saveSettings(localSettings);
    alert(isAr ? 'تم حفظ الإعدادات بنجاح!' : 'Settings saved successfully!');
  };

  return (
    <div className="py-10">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center border border-border">
            <Settings className="w-8 h-8 text-muted-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">{isAr ? 'لوحة التحكم' : 'Admin Dashboard'}</h1>
            <p className="text-muted-foreground">{isAr ? 'إدارة إعدادات الموقع والتسعير' : 'Manage website settings and pricing'}</p>
          </div>
        </div>
        <p role="note" className="mb-6 rounded-md border border-amber-300 bg-amber-50 p-4 leading-8 text-amber-950">تنبيه: هذه الإعدادات تُحفظ في هذا المتصفح فقط، ولا تغيّر الموقع عند العملاء.</p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* Pricing Settings */}
            <div className="glass-card p-6 md:p-8 rounded-3xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="text-accent" />
                {isAr ? 'إعدادات التسعير للحاسبة' : 'Calculator Pricing Settings'}
              </h2>
              
              <div className="grid gap-6">
                <div className="grid gap-2">
                  <Label>{isAr ? 'سعر الكيلو (ريال)' : 'Price per KG (SAR)'}</Label>
                  <Input 
                    type="number" 
                    value={localSettings.pricePerKg} 
                    onChange={e => setLocalSettings({...localSettings, pricePerKg: Number(e.target.value)})}
                    className="bg-primary/50 border-border"
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label>{isAr ? 'الحد الأقصى للوزن للشحن الجوي (كج)' : 'Max Weight for Air Cargo (KG)'}</Label>
                  <Input 
                    type="number" 
                    value={localSettings.maxAirWeight} 
                    onChange={e => setLocalSettings({...localSettings, maxAirWeight: Number(e.target.value)})}
                    className="bg-primary/50 border-border"
                  />
                </div>

                <div className="grid gap-2">
                  <Label className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    {isAr ? 'رقم الواتساب للاستفسارات' : 'WhatsApp Number for Inquiries'}
                  </Label>
                  <Input 
                    type="text" 
                    value={localSettings.whatsappNumber} 
                    onChange={e => setLocalSettings({...localSettings, whatsappNumber: e.target.value})}
                    className="bg-primary/50 border-border text-left"
                    dir="ltr"
                    placeholder="+966500000000"
                  />
                </div>
              </div>
            </div>

            {/* Texts Settings */}
            <div className="glass-card p-6 md:p-8 rounded-3xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Type className="text-accent" />
                النصوص التعيينية للحاسبة
              </h2>
              
              <div className="grid gap-6">
                <div className="grid gap-2">
                  <Label>عنوان الحاسبة</Label>
                  <Input 
                    type="text" 
                    value={localSettings.title || ''} 
                    onChange={e => setLocalSettings({...localSettings, title: e.target.value})}
                    className="bg-primary/50 border-border"
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label>الوصف</Label>
                  <Input 
                    type="text" 
                    value={localSettings.description || ''} 
                    onChange={e => setLocalSettings({...localSettings, description: e.target.value})}
                    className="bg-primary/50 border-border"
                  />
                </div>

                <div className="grid gap-2">
                  <Label>الملاحظة الدقيقة (تحت الوصف)</Label>
                  <Input 
                    type="text" 
                    value={localSettings.disclaimer || ''} 
                    onChange={e => setLocalSettings({...localSettings, disclaimer: e.target.value})}
                    className="bg-primary/50 border-border"
                  />
                </div>
              </div>

              <Button onClick={handleSave} className="mt-8 bg-success hover:bg-success/90 gap-2">
                <Save className="w-4 h-4" />
                {isAr ? 'حفظ الإعدادات' : 'Save Settings'}
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            <div className="glass-card p-6 rounded-3xl">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <PackageSearch className="text-gold" />
                {isAr ? 'إحصائيات سريعة' : 'Quick Stats'}
              </h3>
              <div className="space-y-4">
                <div className="bg-secondary/50 p-4 rounded-xl border border-border">
                  <p className="text-muted-foreground text-sm">{isAr ? 'طلبات التسعير اليوم' : 'Quote Requests Today'}</p>
                  <p className="text-2xl font-bold mt-1">12</p>
                </div>
                <div className="bg-secondary/50 p-4 rounded-xl border border-border">
                  <p className="text-muted-foreground text-sm">{isAr ? 'شحنات نشطة' : 'Active Shipments'}</p>
                  <p className="text-2xl font-bold mt-1">45</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
