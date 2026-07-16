import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, ShieldCheck, Calculator, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Knowledge() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const articles = [
    {
      title: isAr ? 'كيف أختار مصنعًا في الصين؟' : 'How to choose a factory in China?',
      desc: isAr ? 'خطوات عملية للتأكد من موثوقية المصنع وقدرته على الإنتاج بالجودة المطلوبة.' : 'Practical steps to ensure factory reliability and production capabilities.',
      icon: BookOpen,
      color: 'text-accent'
    },
    {
      title: isAr ? 'كيف أتجنب الاحتيال؟' : 'How to avoid fraud?',
      desc: isAr ? 'أهم العلامات الحمراء التي يجب الانتباه لها عند التعامل مع مورد جديد.' : 'Top red flags to watch out for when dealing with a new supplier.',
      icon: ShieldCheck,
      color: 'text-destructive'
    },
    {
      title: isAr ? 'ما الفرق بين الوزن الفعلي والحجمي؟' : 'Actual vs Volumetric Weight?',
      desc: isAr ? 'شرح مبسط لكيفية حساب شركات الطيران لتكلفة الشحن بناءً على أبعاد الشحنة.' : 'Simple explanation of how airlines calculate shipping costs based on dimensions.',
      icon: Calculator,
      color: 'text-gold'
    },
    {
      title: isAr ? 'كيف أحسب تكلفة الاستيراد؟' : 'How to calculate import costs?',
      desc: isAr ? 'دليل شامل يشمل سعر المنتج، الشحن، الجمارك، والضرائب.' : 'Comprehensive guide including product price, shipping, customs, and taxes.',
      icon: HelpCircle,
      color: 'text-success'
    }
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">{isAr ? 'مركز المعرفة للمستوردين' : 'Knowledge Center for Importers'}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {isAr ? 'مقالات ودروس مجانية لمساعدتك في رحلة الاستيراد من الصين بأمان واحترافية.' : 'Free articles and lessons to help you on your import journey from China safely and professionally.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {articles.map((article, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl group hover:border-border transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 border border-border group-hover:scale-110 transition-transform">
                <article.icon className={`w-7 h-7 ${article.color}`} />
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{article.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{article.desc}</p>
              <div className="text-sm font-bold text-accent flex items-center gap-2">
                {isAr ? 'اقرأ المزيد' : 'Read More'} 
                <span className="rtl:rotate-180 inline-block">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
