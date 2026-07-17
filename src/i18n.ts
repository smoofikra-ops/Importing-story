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
        badge: 'شحن سريع | سعر منافس | من المورد إلى بابك | تتبع مباشر | خدمة التشغيل السريع',
        title1: 'اطلب المنتج اللي تبحث عنه...',
        title2: 'ونحن نوفره ونوصله لك.',
        subtitle: 'من البحث عن المورد وحتى وصول الطلب إلى بابك... نمو تاجر يتولى كل خطوة.',
        btnSourcing: 'أريد توفير منتج',
        btnShipping: 'أريد شحن منتجاتي',
        btnFastFulfillment: 'خدمة التشغيل السريع',
        btnCalc: 'احسب التكلفة',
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
        rights: 'جميع الحقوق محفوظة لمنصة نمو تاجر'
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
        badge: 'Fast Shipping | Competitive Price | Supplier to Door | Live Tracking | Fast Fulfillment',
        title1: 'Request the product you are looking for...',
        title2: 'We source it and deliver it to you.',
        subtitle: 'From finding the supplier to arriving at your door... Nomu Tajer handles every step.',
        btnSourcing: 'I want to source a product',
        btnShipping: 'I want to ship my products',
        btnFastFulfillment: 'Fast Fulfillment',
        btnCalc: 'Calculate Cost',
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
        rights: 'All rights reserved to Nomu Tajer Platform'
      }
    }
  },
  zh: {
    translation: {
      nav: {
        home: '首页',
        services: '服务',
        tracking: '追踪货物',
        knowledge: '知识中心',
        admin: '控制面板',
      },
      hero: {
        badge: '快速空运 | 极具竞争力的价格 | 供应商到门 | 实时追踪 | 快速履约服务',
        title1: '请求您正在寻找的产品...',
        title2: '我们采购并将其交付给您。',
        subtitle: '从寻找供应商到到达您家门... Nomu Tajer 平台处理每一步。',
        btnSourcing: '我想要采购产品',
        btnShipping: '我想要运送我的产品',
        btnFastFulfillment: '快速履约服务',
        btnCalc: '计算成本',
      },
      trust: {
        officeGZ: '广州办公室',
        warehouseRUH: '利雅得仓库',
        arabicSupport: '阿拉伯语和英语支持',
        updates: '持续更新',
        pics: '发货前照片',
        vid: '发货前视频',
        receive: '利雅得内接收'
      },
      services: {
        title: '我们的服务',
        srv1: '仅发货',
        srv1Desc: '如果您的产品已经在中国供应商那里准备好，我们将接收、检查并运送到利雅得。',
        srv2: '全面进口',
        srv2Desc: '如果您没有供应商，我们的团队会寻找合适的工厂，进行谈判、检验、购买并运送。'
      },
      shippingMethods: {
        title: '运输方式',
        airFast: '快速空运',
        economic: '经济货运',
        samples: '样品运输',
        fcl: '整箱货运 (FCL)',
        lcl: '拼箱货运 (LCL)',
        comingSoon: '即将推出'
      },
      calc: {
        title: '运费计算器',
        step1: '个人详细信息',
        step2: '产品详细信息',
        step3: '货物尺寸',
        name: '姓名',
        phone: '电话号码',
        city: '城市',
        category: '产品类别',
        categories: {
          electronics: '电子产品',
          clothes: '服装',
          home: '家居用品',
          restaurant: '餐厅设备',
          factory: '工厂设备',
          beauty: '美容护理',
          cleaning: '清洁用品',
          plastic: '塑料',
          furniture: '家具',
          accessories: '配件',
          agriculture: '农业',
          autoParts: '汽车配件',
          other: '其他'
        },
        cartons: '纸箱数量',
        length: '长度 (厘米)',
        width: '宽度 (厘米)',
        height: '高度 (厘米)',
        weight: '重量 (公斤)',
        volumetricWeight: '体积重量',
        actualWeight: '实际重量',
        chargeableWeight: '计费重量',
        estCost: '预估费用',
        largeShipmentMsg: '这批货物似乎大于标准空运。我们的专家团队将审核详细信息并联系您以提供最佳方案。',
        sendToTeam: '发送详细信息给团队'
      },
      delivery: {
        title: '交付和提取',
        inRiyadh: '利雅得内',
        outRiyadh: '利雅得外',
        collect: '从我们利雅得仓库提取',
        deliveryRiyadh: '利雅得内可送货',
        shippingAll: '可运送至沙特阿拉伯所有地区',
        costOnCustomer: '国内运费由客户承担'
      },
      whyUs: {
        title: '为什么选择我们？',
        p1Title: '不知道如何与供应商打交道？',
        p1Desc: '交给我们吧。',
        p2Title: '害怕将钱转给未知的供应商？',
        p2Desc: '我们会跟进。',
        p3Title: '第一次进口？',
        p3Desc: '我们一步步带您走。',
        p4Title: '没有时间？',
        p4Desc: '我们处理细节。与其浪费时间搜索...不如让我们的团队代劳。'
      },
      timeline: {
        title: '运作方式',
        s1: '发送请求',
        s2: '搜索或接收货物',
        s3: '检验',
        s4: '发货',
        s5: '到达利雅得',
        s6: '接收'
      },
      contact: {
        title: '联系我们',
        saudiNumber: '沙特号码',
        chinaNumber: '中国号码',
        workingHours: '工作时间'
      },
      footer: {
        rights: '版权所有 Nomu Tajer 平台'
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
