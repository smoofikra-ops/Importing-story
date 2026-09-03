import { useTranslation } from 'react-i18next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

export default function FAQ() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const faqs = isAr ? [
    { q: 'كم تستغرق عملية الشحن الجوي؟', a: 'غالباً تستغرق من 7 إلى 10 أيام عمل من تاريخ الإقلاع حتى وصولها لمستودعنا بالرياض.' },
    { q: 'هل تقدمون ضمان على البضائع؟', a: 'نحن نضمن لك مطابقة البضاعة للمواصفات التي طلبتها عند الاستلام من المورد، ونقوم بتصويرها وتوثيقها قبل الشحن.' },
    { q: 'كيف أحسب التكلفة الإجمالية؟', a: 'يمكنك استخدام حاسبة الشحن في الموقع لمعرفة التكلفة التقريبية بناءً على الوزن الحجمي أو الفعلي.' },
    { q: 'هل تخلصون البضائع جمركياً؟', a: 'نعم، نوفر خدمة شاملة تتضمن الاستلام والشحن والتخليص الجمركي حتى باب مستودعك.' },
    { q: 'ما هو الحد الأدنى للوزن في الشحن الجوي؟', a: 'الحد الأدنى للشحن الجوي الاقتصادي هو 10 كج، وفي حال أقل من ذلك تحسب تسعيرة العينات.' },
    { q: 'كيف أضمن عدم تعرضي للاحتيال من المورد؟', a: 'نقوم بدفع المبلغ للمصنع بناءً على مراحل متبوعة بفحص الجودة لضمان حقوقك.' },
    { q: 'هل تشحنون لمدن غير الرياض؟', a: 'نعم، مستودعنا الرئيسي بالرياض ولكن نوفر الشحن الداخلي لجميع مدن المملكة بتكلفة إضافية.' },
    { q: 'ما الفرق بين الوزن الفعلي والوزن الحجمي؟', a: 'الوزن الفعلي هو وزن الشحنة على الميزان، أما الحجمي فهو مقاسات الكرتون (الطول×العرض×الارتفاع/5000). شركات الطيران تعتمد أيهما أعلى.' }
  ] : [
    { q: 'How long does air freight take?', a: 'Usually 7 to 10 business days from departure until arrival at our Riyadh warehouse.' },
    { q: 'Do you provide a guarantee on the goods?', a: 'We guarantee that the goods match your requested specifications upon receipt from the supplier, with photos/videos before shipping.' },
    { q: 'How do I calculate the total cost?', a: 'You can use the shipping calculator on our website for an estimate based on actual or volumetric weight.' },
    { q: 'Do you clear customs?', a: 'Yes, we provide a comprehensive service including receiving, shipping, and customs clearance to your door.' },
    { q: 'What is the minimum weight for air freight?', a: 'The minimum for economic air cargo is 10kg, anything less is charged at sample rates.' },
    { q: 'How do I ensure I won\'t be scammed by a supplier?', a: 'We pay the factory in stages followed by quality inspections to protect your funds.' },
    { q: 'Do you ship to cities other than Riyadh?', a: 'Yes, our main warehouse is in Riyadh, but we offer domestic shipping to all cities in Saudi Arabia at an additional cost.' },
    { q: 'What is the difference between actual and volumetric weight?', a: 'Actual is the scale weight. Volumetric is based on dimensions (LxWxH/5000). Airlines charge based on whichever is higher.' }
  ];

  return (
    <section className="py-12 md:py-24 relative z-10 bg-transparent" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-3 tracking-tight">
            {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            {isAr ? 'إجابات واضحة ومباشرة لأكثر الأسئلة تكراراً حول خدماتنا' : 'Clear answers to the most common questions about our services'}
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto glass-card p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border/80 shadow-lg">
          <Accordion className="w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-border/60">
                <AccordionTrigger className={`hover:no-underline text-foreground hover:text-accent text-base sm:text-lg md:text-xl font-bold py-4 sm:py-5 ${isAr ? 'text-right' : 'text-left'}`}>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className={`text-muted-foreground leading-relaxed text-sm sm:text-base md:text-lg pb-4 sm:pb-5 font-normal ${isAr ? 'text-right' : 'text-left'}`}>
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
