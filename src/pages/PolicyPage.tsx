import { Link, useParams } from 'react-router-dom';
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react';

type Section = { heading: string; text: string };
type Policy = { title: string; intro: string; sections: Section[] };

const common = 'تُحدد التفاصيل النهائية في عرض السعر أو الاتفاق المعتمد مع العميل، مع مراعاة الأنظمة السارية في المملكة العربية السعودية.';
const policies: Record<string, Policy> = {
  terms: {
    title: 'شروط الاستخدام',
    intro: 'توضح هذه الصفحة الإطار العام لاستخدام موقع نمو تاجر وطلب خدمات التوريد والشحن.',
    sections: [
      { heading: 'طبيعة الخدمة', text: 'تساعد نمو تاجر التجار على طلب توفير المنتجات أو تنسيق شحن المنتجات الجاهزة من مصادر محلية ودولية. إرسال طلب أو استخدام الحاسبة لا يُنشئ بحد ذاته عقدًا ملزمًا أو التزامًا بتوفير منتج.' },
      { heading: 'دقة البيانات', text: 'يلتزم مقدم الطلب بتزويدنا بمعلومات صحيحة قدر الإمكان عن المنتج والكمية والوجهة والتواصل وأي متطلبات نظامية خاصة بالسلعة.' },
      { heading: 'عروض الأسعار', text: 'الأسعار المعروضة بالحاسبة تقديرية. لا يعتمد السعر أو جدول التنفيذ أو نطاق الخدمة إلا بعد مراجعة الطلب وإصدار عرض سعر واتفاق العميل عليه.' },
      { heading: 'السلع والالتزام النظامي', text: 'تخضع الطلبات لإمكانية التوريد والأنظمة والتصاريح ومتطلبات المطابقة والاستيراد ذات العلاقة. ويجوز عدم قبول طلب سلعة محظورة أو مقيدة أو غير قابلة للتوريد بصورة نظامية.' },
      { heading: 'التواصل', text: 'قد نتواصل باستخدام المعلومات التي يقدمها العميل لمتابعة طلبه والرد على استفساراته.' },
    ],
  },
  privacy: {
    title: 'سياسة الخصوصية',
    intro: 'نوضح هنا كيف تُستخدم البيانات التي يقدمها الزائر عند طلب عرض سعر أو التواصل مع نمو تاجر.',
    sections: [
      { heading: 'البيانات التي يقدمها العميل', text: 'قد تشمل الاسم ورقم الجوال والبريد والمدينة وتفاصيل المنتجات والكميات والصور أو الروابط والمواصفات التي يختار العميل مشاركتها.' },
      { heading: 'غرض الاستخدام', text: 'نستخدم البيانات للتواصل ومراجعة الطلب والبحث عن خيارات التوريد وإعداد عرض السعر وتنسيق الخدمات المطلوبة، وللامتثال للمتطلبات النظامية عند انطباقها.' },
      { heading: 'مشاركة البيانات', text: 'قد يلزم مشاركة الحد الضروري من تفاصيل المنتجات أو الشحن مع مورّد أو مزود خدمة لتنفيذ الطلب، مع مراعاة المتطلبات النظامية والاتفاقات ذات العلاقة.' },
      { heading: 'وسيلة تقديم الطلب', text: 'عند الضغط على زر تجهيز الرسالة، قد يفتح الموقع تطبيق البريد الإلكتروني أو واتساب حسب وسيلة التواصل المتاحة. لا تُرسل الرسالة إلا بإجراء من العميل عبر الوسيلة المختارة.' },
      { heading: 'حقوق صاحب البيانات', text: 'يمكن إرسال استفسارات الخصوصية أو طلبات ممارسة الحقوق النظامية إلى info@nomutajer.com. تخضع معالجة الطلب للمتطلبات النظامية والاحتفاظ الواجب بالبيانات.' },
    ],
  },
  shipping: {
    title: 'سياسة الشحن والتسليم',
    intro: 'تختلف ترتيبات الشحن بحسب بلد المصدر وطبيعة المنتج ووجهة التسليم، ويُحدد نطاق التنفيذ في عرض السعر.',
    sections: [
      { heading: 'نطاق المصادر', text: 'نساعد في توفير المنتجات من موردين داخل المملكة ومن الصين ومصادر دولية أخرى. توافر مسار الشحن أو بلد المصدر يعتمد على الطلب وإمكانية الخدمة.' },
      { heading: 'بداية المدة', text: 'لا تُحسب مدة التوصيل إلا بعد تحقق الشروط المحددة في العرض، مثل جاهزية المنتج واستلامه واعتماد البيانات والمستندات المطلوبة.' },
      { heading: 'مواعيد التسليم', text: 'المدد تقديرية وقد تتغير بسبب النقل أو التفتيش أو الإجراءات الجمركية أو المتطلبات التنظيمية أو ظروف خارجة عن السيطرة. يُوضح الجدول المتوقع لكل طلب على حدة.' },
      { heading: 'الوزن والتكاليف', text: 'قد يتأثر السعر بالوزن الفعلي أو الحجمي ونوع المنتج ومصدره والوجهة والخدمات الإضافية. لا تُعد نتيجة الحاسبة تسعيرة نهائية.' },
      { heading: 'التسليم داخل المملكة', text: 'توضح عروض الأسعار ما إذا كان التسليم داخل الرياض أو إلى مدينة أخرى مشمولًا، وأي رسوم للشحن الداخلي أو المناولة.' },
    ],
  },
  payment: {
    title: 'سياسة الدفع والاسترداد',
    intro: 'تُحدد الدفعات ووسائل التحصيل ونقاط الاستحقاق وشروط أي استرداد في عرض السعر أو الاتفاق الخاص بكل طلب.',
    sections: [
      { heading: 'الأسعار والرسوم', text: 'لا يُعد السعر التقديري في الحاسبة فاتورة أو التزامًا نهائيًا. يوضح عرض السعر المعتمد المبلغ والخدمات المشمولة والرسوم والضرائب المطبقة بحسب الحالة.' },
      { heading: 'اعتماد الطلب', text: 'لا يُباشر الشراء أو حجز الخدمات المدفوعة إلا وفق خطوات القبول والدفع المتفق عليها مع العميل.' },
      { heading: 'الإلغاء والاسترداد', text: 'يعتمد أي استرداد على حالة الطلب والمبالغ التي دُفعت فعليًا للموردين أو مقدمي الخدمات والالتزامات التعاقدية، وبما لا ينتقص من حقوق العميل النظامية.' },
      { heading: 'التواصل المالي', text: 'للاستفسار عن فاتورة أو دفعة أو طلب استرداد، تواصل على info@nomutajer.com مع رقم الطلب إن توفر.' },
    ],
  },
  returns: {
    title: 'سياسة الاستبدال والاسترجاع',
    intro: 'تختلف معالجة طلبات الاستبدال والاسترجاع باختلاف نوع المنتج ودور نمو تاجر في العملية وشروط المورد والأحكام النظامية.',
    sections: [
      { heading: 'الإبلاغ عن المشكلة', text: 'إذا وصل المنتج مختلفًا عن الوصف المعتمد أو ظهر به تلف، يُرجى التواصل مع الفريق وإرفاق رقم الطلب وصور توضح المشكلة وأي محضر استلام متاح.' },
      { heading: 'المراجعة والتحقق', text: 'تتم مراجعة الحالة والمواصفات المتفق عليها وسجلات الفحص والنقل وشروط المورد لمعرفة الإجراء المناسب.' },
      { heading: 'الطلبات المخصصة', text: 'قد تنطبق شروط خاصة على المنتجات المصنّعة حسب الطلب أو المستوردة خصيصًا، على ألا تتعارض مع الحقوق النظامية الواجبة التطبيق.' },
      { heading: 'طريقة المعالجة', text: 'قد تشمل المعالجة الاستبدال أو الإصلاح أو الاسترجاع أو التعويض المناسب بحسب الحالة والاتفاق والأنظمة السارية. لا تُضمن نتيجة محددة قبل التحقق من الطلب.' },
    ],
  },
  warranty: {
    title: 'الضمان وفحص المنتجات',
    intro: 'الفحص والتوثيق خدمات تختلف عن ضمان المصنع أو ضمان المنتج، ويجب تمييز كل منها في عرض السعر.',
    sections: [
      { heading: 'الفحص قبل الشحن', text: 'يمكن تنسيق فحص المنتجات أو تصويرها أو مطابقة بعض المواصفات بحسب نطاق الخدمة المتفق عليه وتوافرها لدى المورد أو مركز الاستلام.' },
      { heading: 'حدود الفحص', text: 'الفحص البصري أو فحص العينات لا يُعد ضمانًا مطلقًا من العيوب الخفية ولا بديلًا عن اختبارات المطابقة الفنية المطلوبة للسلعة.' },
      { heading: 'ضمانات المورد أو المصنع', text: 'إذا كان للمنتج ضمان من المورد أو الشركة المصنعة، تُوضح شروطه ومدته والجهة المسؤولة عنه وفق المستندات المتاحة والاتفاق الخاص بالطلب.' },
      { heading: 'المطالبة والمتابعة', text: 'يمكن التواصل مع نمو تاجر لإحالة الملاحظات ومراجعة المستندات وترتيب المتابعة ضمن نطاق الخدمة المتفق عليها وحقوق العميل النظامية.' },
    ],
  },
};

const allLinks = [
  ['terms','شروط الاستخدام'], ['privacy','سياسة الخصوصية'], ['shipping','سياسة الشحن والتسليم'],
  ['payment','سياسة الدفع والاسترداد'], ['returns','سياسة الاستبدال والاسترجاع'], ['warranty','الضمان والفحص'],
] as const;

export default function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const policy = slug ? policies[slug] : undefined;
  if (!policy) return (
    <section className="mx-auto max-w-4xl px-4 py-14 text-right" dir="rtl">
      <h1 className="text-3xl font-black">هذه السياسة غير موجودة</h1>
      <Link to="/" className="mt-5 inline-flex items-center gap-2 underline"><ArrowRight size={17} /> العودة للرئيسية</Link>
    </section>
  );
  return (
    <article dir="rtl" className="mx-auto max-w-5xl px-4 py-10 text-right sm:px-6 sm:py-16">
      <Link to="/" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-teal-800 hover:underline"><ArrowRight size={16} /> الرئيسية</Link>
      <header className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800"><ShieldCheck size={15} /> معلومات وشروط الخدمة</div>
        <h1 className="text-3xl font-black leading-tight text-slate-950 sm:text-4xl">{policy.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700">{policy.intro}</p>
      </header>
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="space-y-4">
          {policy.sections.map((section,i) => (
            <section key={section.heading} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex items-center gap-3"><span dir="ltr" className="text-sm font-black text-teal-700">{String(i+1).padStart(2,'0')}</span><h2 className="text-lg font-black text-slate-900">{section.heading}</h2></div>
              <p className="mt-3 text-sm leading-8 text-slate-700 sm:text-base">{section.text}</p>
            </section>
          ))}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-8 text-amber-950">{common} هذه صفحة معلومات عامة أولية، وتحتاج مراجعة واعتمادًا قانونيًا وتشغيليًا قبل اعتبارها سياسة تعاقدية نهائية.</div>
          <div className="rounded-2xl bg-[#17252a] p-6 text-white"><h2 className="text-lg font-black">عندك استفسار؟</h2><p className="mt-2 text-sm leading-7 text-slate-200">راسلنا لتوضيح تفاصيل طلبك أو شروط الخدمة المناسبة له.</p><a href="mailto:info@nomutajer.com" dir="ltr" className="mt-3 inline-flex min-h-10 items-center gap-2 font-bold text-[#f2c981] hover:underline"><FileText size={16} /> info@nomutajer.com</a></div>
        </div>
        <aside className="self-start rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6">
          <h2 className="mb-3 text-sm font-black text-slate-950">بقية السياسات</h2>
          <nav aria-label="السياسات الأخرى" className="grid gap-1">
            {allLinks.map(([id, title]) => <Link key={id} to={`/policies/${id}`} aria-current={slug===id?'page':undefined} className={`rounded-lg px-3 py-2 text-sm leading-6 transition ${slug===id?'bg-teal-50 font-black text-teal-900':'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>{title}</Link>)}
          </nav>
        </aside>
      </div>
    </article>
  );
}
