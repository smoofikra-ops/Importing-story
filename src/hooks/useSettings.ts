import { useState, useEffect } from 'react';

export interface AppSettings {
  pricePerKg: number;
  maxAirWeight: number;
  whatsappNumber: string;
  title: string;
  description: string;
  disclaimer: string;
}

const DEFAULT_SETTINGS: AppSettings = {
  pricePerKg: 65,
  maxAirWeight: 300,
  whatsappNumber: '+966500000000',
  title: 'احسب تكلفة الشحن من الصين إلى السعودية',
  description: 'أدخل بيانات شحنتك بشكل تقريبي، وسنحسب لك تكلفة الشحن الجوي التقديرية خلال ثوانٍ.',
  disclaimer: 'هذه الحاسبة تعطي تكلفة تقريبية فقط، وسيتم تأكيد السعر النهائي بعد مراجعة فريقنا.'
};

export function getContactPhone(value: unknown): string | null {
  const digits = typeof value === 'string' ? value.replace(/\D/g, '') : '';
  return /^[1-9]\d{7,14}$/.test(digits) && digits !== '966500000000' ? digits : null;
}

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = typeof window === 'undefined' ? null : localStorage.getItem('app_settings');
    if (saved) {
      try {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      } catch (e) {
        return DEFAULT_SETTINGS;
      }
    }
    return DEFAULT_SETTINGS;
  });

  const saveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    localStorage.setItem('app_settings', JSON.stringify(newSettings));
  };

  return { settings, saveSettings };
}