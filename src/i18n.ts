import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        services: 'خدماتنا',
        tracking: 'تتبع الشحنة',
        knowledge: 'مركز المعرفة',
        admin: 'لوحة التحكم',
      },
      hero: {
        line1: 'من المصنع في الصين...',
        line2: 'إلى مستودعنا في الرياض...',
        line3: 'ومن هناك إلى باب نشاطك التجاري.',
        line4: 'ما تحتاج تسافر للصين...',
        line4_2: 'إحنا نمثلك هناك.',
        line5: 'ندور لك...',
        line5_2: 'نتفاوض... نفحص... نشحن... ونتابع... حتى تستلم شحنتك.',
        calcBtn: 'احسب تكلفة الشحن',
        quoteBtn: 'اطلب عرض سعر',
        whatsappBtn: 'تواصل واتساب',
      },
      trust: {
        officeGZ: 'مكتب في قوانزو',
        warehouseRUH: 'مستودع بالرياض',
        arabicSupport: 'متابعة باللغة العربية',
        updates: 'تحديثات مستمرة',
        pics: 'صور قبل الشحن',
        vid: 'فيديو قبل الشحن',
        receive: 'استلام داخل الرياض'
      },
      services: {
        title: 'خدماتنا',
        srv1: 'الشحن فقط',
        srv1Desc: 'إذا كانت منتجاتك جاهزة لدى المورد في الصين، نستلمها ونفحصها ونشحنها حتى تصل إلى الرياض.',
        srv2: 'الاستيراد الكامل',
        srv2Desc: 'إذا ما عندك مورد، فريقنا يبحث لك عن المصنع المناسب ويتفاوض ويفحص ويشتري ويشحن.'
      },
      shippingMethods: {
        title: 'طرق الشحن',
        airFast: 'الشحن الجوي السريع',
        economic: 'الشحن الاقتصادي',
        samples: 'شحن العينات',
        fcl: 'FCL',
        lcl: 'LCL',
        comingSoon: 'قريباً'
      },
      calc: {
        title: 'حاسبة الشحن',
        step1: 'البيانات الشخصية',
        step2: 'تفاصيل المنتجات',
        step3: 'أبعاد الشحنة',
        name: 'الاسم',
        phone: 'رقم الجوال',
        city: 'المدينة',
        category: 'نوع المنتجات',
        categories: {
          electronics: 'إلكترونيات',
          clothes: 'ملابس',
          home: 'أدوات منزلية',
          restaurant: 'معدات مطاعم',
          factory: 'معدات مصانع',
          beauty: 'تجميل وعناية',
          cleaning: 'مواد تنظيف',
          plastic: 'بلاستيك',
          furniture: 'أثاث',
          accessories: 'إكسسوارات',
          agriculture: 'زراعة',
          autoParts: 'قطع غيار سيارات',
          other: 'أخرى'
        },
        cartons: 'عدد الكراتين',
        length: 'الطول (سم)',
        width: 'العرض (سم)',
        height: 'الارتفاع (سم)',
        weight: 'الوزن (كج)',
        volumetricWeight: 'الوزن الحجمي',
        actualWeight: 'الوزن الفعلي',
        chargeableWeight: 'الوزن المحتسب',
        estCost: 'التكلفة التقديرية',
        largeShipmentMsg: 'يبدو أن هذه الشحنة أكبر من الشحن الجوي المعتاد. فريقنا المختص راح يراجع تفاصيلها ويتواصل معك بأفضل خيار.',
        sendToTeam: 'أرسل التفاصيل للفريق'
      },
      delivery: {
        title: 'التسليم والتوصيل',
        inRiyadh: 'داخل الرياض',
        outRiyadh: 'خارج الرياض',
        collect: 'استلام من مستودعنا بالرياض',
        deliveryRiyadh: 'يتوفر توصيل داخل الرياض',
        shippingAll: 'يتوفر شحن لجميع مناطق المملكة',
        costOnCustomer: 'تكلفة الشحن الداخلي على العميل'
      },
      whyUs: {
        title: 'ليش تختارنا؟',
        p1Title: 'ما تعرف تتعامل مع الموردين؟',
        p1Desc: 'خلها علينا.',
        p2Title: 'خايف تحول فلوس لمورد ما تعرفه؟',
        p2Desc: 'إحنا نتابع معك.',
        p3Title: 'أول مرة تستورد؟',
        p3Desc: 'نمشي معك خطوة بخطوة.',
        p4Title: 'ما عندك وقت؟',
        p4Desc: 'إحنا نتولى التفاصيل. بدل ما تضيع وقتك في البحث... خل فريقنا يسويها عنك.'
      },
      timeline: {
        title: 'خطوات العمل',
        s1: 'ترسل الطلب',
        s2: 'نبحث أو نستلم البضاعة',
        s3: 'نفحصها',
        s4: 'نشحنها',
        s5: 'تصل الرياض',
        s6: 'تستلمها'
      },
      contact: {
        title: 'تواصل معنا',
        saudiNumber: 'الرقم السعودي',
        chinaNumber: 'الرقم الصيني',
        workingHours: 'أوقات العمل'
      },
      footer: {
        rights: 'جميع الحقوق محفوظة لشركة الشهيلي للاستيراد من الصين'
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        services: 'Services',
        tracking: 'Track Shipment',
        knowledge: 'Knowledge Center',
        admin: 'Admin',
      },
      hero: {
        line1: 'From the factory in China...',
        line2: 'To our warehouse in Riyadh...',
        line3: 'And straight to your business door.',
        line4: 'No need to travel to China...',
        line4_2: 'We represent you there.',
        line5: 'We search...',
        line5_2: 'negotiate... inspect... ship... and track... until you receive your shipment.',
        calcBtn: 'Calculate Shipping',
        quoteBtn: 'Request Quote',
        whatsappBtn: 'WhatsApp Us',
      },
      trust: {
        officeGZ: 'Office in Guangzhou',
        warehouseRUH: 'Warehouse in Riyadh',
        arabicSupport: 'Arabic & English Support',
        updates: 'Continuous Updates',
        pics: 'Pre-shipment Photos',
        vid: 'Pre-shipment Videos',
        receive: 'Receive inside Riyadh'
      },
      services: {
        title: 'Our Services',
        srv1: 'Shipping Only',
        srv1Desc: 'If your products are ready with the supplier in China, we receive, inspect, and ship them to Riyadh.',
        srv2: 'Full Import',
        srv2Desc: 'If you have no supplier, our team finds the right factory, negotiates, inspects, buys, and ships.'
      },
      shippingMethods: {
        title: 'Shipping Methods',
        airFast: 'Fast Air Cargo',
        economic: 'Economic Cargo',
        samples: 'Sample Shipping',
        fcl: 'FCL',
        lcl: 'LCL',
        comingSoon: 'Coming Soon'
      },
      calc: {
        title: 'Shipping Calculator',
        step1: 'Personal Details',
        step2: 'Product Details',
        step3: 'Shipment Dimensions',
        name: 'Name',
        phone: 'Phone Number',
        city: 'City',
        category: 'Product Category',
        categories: {
          electronics: 'Electronics',
          clothes: 'Clothes',
          home: 'Home Goods',
          restaurant: 'Restaurant Equipment',
          factory: 'Factory Equipment',
          beauty: 'Beauty & Care',
          cleaning: 'Cleaning Supplies',
          plastic: 'Plastic',
          furniture: 'Furniture',
          accessories: 'Accessories',
          agriculture: 'Agriculture',
          autoParts: 'Auto Parts',
          other: 'Other'
        },
        cartons: 'Number of Cartons',
        length: 'Length (cm)',
        width: 'Width (cm)',
        height: 'Height (cm)',
        weight: 'Weight (kg)',
        volumetricWeight: 'Volumetric Weight',
        actualWeight: 'Actual Weight',
        chargeableWeight: 'Chargeable Weight',
        estCost: 'Estimated Cost',
        largeShipmentMsg: 'This shipment appears larger than standard air cargo. Our expert team will review the details and contact you with the best option.',
        sendToTeam: 'Send Details to Team'
      },
      delivery: {
        title: 'Delivery & Pickup',
        inRiyadh: 'Inside Riyadh',
        outRiyadh: 'Outside Riyadh',
        collect: 'Collect from our Riyadh warehouse',
        deliveryRiyadh: 'Delivery available inside Riyadh',
        shippingAll: 'Shipping available to all regions of Saudi Arabia',
        costOnCustomer: 'Domestic shipping cost is borne by the customer'
      },
      whyUs: {
        title: 'Why Choose Us?',
        p1Title: 'Don\'t know how to deal with suppliers?',
        p1Desc: 'Leave it to us.',
        p2Title: 'Afraid to transfer money to an unknown supplier?',
        p2Desc: 'We follow up with you.',
        p3Title: 'First time importing?',
        p3Desc: 'We walk with you step by step.',
        p4Title: 'No time?',
        p4Desc: 'We handle the details. Instead of wasting time searching... let our team do it.'
      },
      timeline: {
        title: 'How It Works',
        s1: 'Send Request',
        s2: 'Search or Receive Goods',
        s3: 'Inspect',
        s4: 'Ship',
        s5: 'Arrive in Riyadh',
        s6: 'Receive'
      },
      contact: {
        title: 'Contact Us',
        saudiNumber: 'Saudi Number',
        chinaNumber: 'China Number',
        workingHours: 'Working Hours'
      },
      footer: {
        rights: 'All rights reserved to Al-Shuhaili Import from China'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar', 
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
