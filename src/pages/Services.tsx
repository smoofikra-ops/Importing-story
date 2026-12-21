import { Link } from 'react-router-dom';

const services = [
  { t: 'توفير المنتجات', d: 'أرسل صورة المنتج أو رابطه أو مواصفاته، ونبحث عن المورد المناسب داخل المملكة أو خارجها ونرسل لك عرض سعر.', to: '/request?path=source', cta: 'اطلب توفير منتج' },
  { t: 'شحن المنتجات الجاهزة', d: 'إذا كانت بضاعتك جاهزة عند المورد، نرتب استلامها وشحنها وتوصيلها حسب بلد المصدر ونطاق الخدمة المتفق عليه.', to: '/request?path=ready', cta: 'احسب تكلفة شحنتك' },
  { t: 'متابعة الشحنة', d: 'تابع حالة طلبك برقم الطلب.', to: '/tracking', cta: 'تتبع الشحنة' },
];

const faqs = [
  ['كم تستغرق عملية الشحن؟', 'تختلف حسب بلد المصدر وطبيعة المنتج وطريقة الشحن والإجراءات الجمركية. توضح المدة المتوقعة في عرض السعر.'],
  ['هل يوجد فحص للبضاعة؟', 'يمكن تنسيق الفحص أو التصوير قبل الشحن حسب نطاق الخدمة المتفق عليه. الفحص ليس ضمانًا للمنتج.'],
  ['كيف أحسب التكلفة؟', 'حاسبة الشحن تعطي تقديرًا للشحن الجوي من الصين فقط. باقي المصادر تُسعَّر بعرض مخصص.'],
  ['ما الفرق بين الوزن الفعلي والحجمي؟', 'الفعلي هو وزن الشحنة على الميزان. الحجمي يُحسب من الأبعاد (الطول × العرض × الارتفاع ÷ 6000 في حاسبتنا، وقد يختلف المقسوم حسب الناقل). يُعتمد الأعلى منهما.'],
  ['هل تشحنون لمدن غير الرياض؟', 'تُحدد وجهة التسليم ورسوم الشحن الداخلي في عرض السعر.'],
  ['كيف تتعاملون مع التخليص الجمركي؟', 'يوضح عرض السعر ما إذا كان التخليص مشمولًا، والمتطلبات النظامية للسلعة.'],
];

export default function Services() {
  return (
    <div className="wrap py-8 sm:py-12">
      <h1 className="page-title">خدمات نمو تاجر</h1>
      <p className="lead mt-2">سواء كنت تبحث عن منتج أو بضاعتك جاهزة، تبدأ من هنا.</p>
      <ol className="mt-8 border-t border-[var(--line)]">
        {services.map((s, i) => (
          <li key={s.t} className="grid items-center gap-3 border-b border-[var(--line)] py-7 md:grid-cols-[4rem_1fr_auto] md:gap-8">
            <span className="text-2xl font-bold text-[var(--sand-ink)]">{`0${i + 1}`}</span>
            <div><h2 className="text-xl font-bold">{s.t}</h2><p className="lead mt-1">{s.d}</p></div>
            <Link to={s.to} className="btn btn-line justify-self-start">{s.cta}</Link>
          </li>
        ))}
      </ol>
      <section className="mt-12 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="mb-3 text-2xl font-bold">أسئلة شائعة</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="border-b border-[var(--line)]">
            <summary className="flex min-h-14 cursor-pointer items-center py-2 font-bold">{q}</summary>
            <p className="lead pb-4">{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
