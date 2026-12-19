import { Link } from 'react-router-dom';
import { Mail, MapPin, PackageSearch, ShieldCheck, Truck, BookOpen } from 'lucide-react';
import { getContactPhone, useSettings } from '../../hooks/useSettings';

const groups = [
  { title: 'المنصة', links: [
    { title: 'الرئيسية', href: '/' }, { title: 'الخدمات', href: '/services' },
    { title: 'طلب توريد أو شحن', href: '/request' }, { title: 'تتبع الشحنة', href: '/tracking' },
  ]},
  { title: 'روابط مهمة', links: [
    { title: 'حساب التاجر', href: '/dashboard' }, { title: 'أكاديمية نمو تاجر', href: '/knowledge' },
    { title: 'تواصل معنا', href: '/contact' },
  ]},
  { title: 'السياسات والشروط', links: [
    { title: 'شروط الاستخدام', href: '/policies/terms' },
    { title: 'سياسة الخصوصية', href: '/policies/privacy' },
    { title: 'سياسة الشحن والتسليم', href: '/policies/shipping' },
    { title: 'سياسة الدفع والاسترداد', href: '/policies/payment' },
    { title: 'سياسة الاستبدال والاسترجاع', href: '/policies/returns' },
    { title: 'الضمان والفحص', href: '/policies/warranty' },
  ]},
];

export default function SiteFooter() {
  const { settings } = useSettings();
  const phone = getContactPhone(settings.whatsappNumber);
  return (
    <footer dir="rtl" className="relative mt-auto overflow-hidden border-t border-slate-800 bg-[#101e23] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-teal-600/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 pb-4 pt-7 sm:px-8 md:pt-8">
        <div className="grid gap-5 border-b border-white/10 pb-5 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-6">
          <div className="text-right">
            <Link to="/" className="inline-flex items-center gap-2 text-2xl font-black text-white"><PackageSearch className="text-[#d9af68]" size={27} /> نمو تاجر</Link>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-300">شريكك في توفير المنتجات من مصادر محلية ودولية، وتنمية تجارتك.</p>
          </div>
          {groups.map(group => (
            <div key={group.title} className="text-right">
              <h2 className="mb-2 text-base font-extrabold text-white">{group.title}</h2>
              <nav aria-label={group.title} className="grid gap-0">
                {group.links.map(item => <Link key={item.href} to={item.href} className="w-fit rounded py-1 text-sm leading-5 text-slate-300 transition hover:text-[#e9c48d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9c48d]">{item.title}</Link>)}
              </nav>
            </div>
          ))}
        </div>
        <div className="grid gap-4 border-b border-white/10 py-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="flex items-start gap-3"><Mail size={19} className="mt-1 shrink-0 text-[#d9af68]" /><div className="text-right"><p className="text-xs font-bold text-slate-400">البريد الرسمي</p><a dir="ltr" href="mailto:info@nomutajer.com" className="mt-1 block text-sm text-white hover:underline">info@nomutajer.com</a></div></div>
          <div className="flex items-start gap-3"><MapPin size={19} className="mt-1 shrink-0 text-[#d9af68]" /><div className="text-right"><p className="text-xs font-bold text-slate-400">موقعنا</p><p className="mt-1 text-sm text-slate-200">الرياض، المملكة العربية السعودية</p></div></div>
          <div className="flex items-start gap-3">{phone ? <Truck size={19} className="mt-1 shrink-0 text-[#d9af68]" /> : <ShieldCheck size={19} className="mt-1 shrink-0 text-[#d9af68]" />}<div className="text-right"><p className="text-xs font-bold text-slate-400">{phone ? 'التواصل' : 'استفسارات وشراكات'}</p>{phone ? <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-white hover:underline">تواصل عبر واتساب</a> : <Link to="/contact" className="mt-1 block text-sm text-white hover:underline">تواصل معنا عبر البريد</Link>}</div></div>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} شركة صفقات كوم للتسويق. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-2"><BookOpen size={14} /><span>معلومات الأسعار والخدمات تخضع لتفاصيل عرض السعر المعتمد.</span></div>
          <p>صُنع بـ <span className="text-[#d9af68]" aria-label="حب">♥</span> بواسطة <a href="https://nmolabs.com" target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:underline">NmoLabs</a></p>
        </div>
      </div>
    </footer>
  );
}
