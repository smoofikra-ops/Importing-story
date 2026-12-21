import { Link } from 'react-router-dom';

const articles = [
  ['كيف أختار مورّدًا مناسبًا؟', ['اطلب ما يثبت نشاط المورد وخبرته في نفس المنتج.', 'اطلب عينة قبل الكمية الكبيرة.', 'اكتب المواصفات والتغليف والمدة وطريقة الدفع في اتفاق واضح.']],
  ['كيف أقلل خطر الاحتيال؟', ['احذر السعر الأقل بكثير من السوق.', 'تأكد أن اسم الحساب البنكي يطابق اسم المورد.', 'لا تدفع المبلغ كاملًا قبل التحقق من البضاعة.']],
  ['ما الفرق بين الوزن الفعلي والحجمي؟', ['الفعلي هو قراءة الميزان.', 'الحجمي: الطول × العرض × الارتفاع (سم) ÷ 6000 في حاسبتنا، وقد يختلف المقسوم حسب الناقل.', 'يُحتسب الشحن على الأعلى منهما.']],
  ['وش يدخل في تكلفة الاستيراد؟', ['سعر المنتج والتغليف.', 'الشحن والتأمين إن وجد.', 'الرسوم الجمركية والضرائب ومتطلبات المطابقة.', 'التوصيل الداخلي والمناولة.']],
] as const;

export default function Knowledge() {
  return (
    <div className="wrap !max-w-3xl py-8 sm:py-12">
      <h1 className="page-title">أكاديمية نمو تاجر</h1>
      <p className="lead mt-2">إرشادات عامة قصيرة قبل أول طلب.</p>
      <div className="mt-6 border-t border-[var(--line)]">
        {articles.map(([q, points]) => (
          <details key={q} className="border-b border-[var(--line)]">
            <summary className="flex min-h-16 cursor-pointer items-center text-lg font-bold">{q}</summary>
            <ul className="lead list-disc pb-5 pr-5">{points.map(p => <li key={p}>{p}</li>)}</ul>
          </details>
        ))}
      </div>
      <Link to="/request" className="btn btn-primary mt-8">ابدأ طلبك</Link>
    </div>
  );
}
