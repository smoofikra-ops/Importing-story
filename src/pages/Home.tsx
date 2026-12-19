import { ArrowUpRight, Boxes, PackageSearch, Plane, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="grid items-center gap-8 py-9 sm:py-16 lg:grid-cols-[1.25fr_.75fr] lg:py-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-amber-950"><Plane size={16} aria-hidden="true" /> مصادر توريد محلية ودولية</p>
          <h1 className="max-w-3xl text-[2rem] font-black leading-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
            {t('hero.title1')} <span className="block text-[#946321]">{t('hero.title2')}</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">{t('hero.subtitle')}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/request" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-slate-950 px-5 font-bold text-white hover:bg-slate-800">ابدأ طلبك <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link to="/services" className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 px-5 font-bold text-slate-900 hover:bg-slate-50">شوف الخدمات</Link>
          </div>
        </div>
        <aside className="rounded-3xl bg-[#17252a] p-5 text-white sm:p-7" aria-label="من طلب المنتج إلى التسليم">
          <p className="mb-3 text-sm font-bold text-amber-200">شريكك في النمو</p>
          <h2 className="text-2xl font-black">من أول منتج إلى توسّع تجارتك</h2>
          <p className="mt-2 leading-7 text-slate-200">سواء تبدأ الآن أو تدير متجرًا قائمًا، نساعدك توفّر المنتجات من موردين داخل المملكة أو من الصين ومصادر دولية متعددة، ونرتّب خطوات التوريد والتوصيل بحسب احتياجك.</p>
          <ol className="mt-5 grid gap-2 text-sm font-bold">
            <li className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2"><PackageSearch size={18} aria-hidden="true" /> تحدد المنتج</li>
            <li className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2"><Boxes size={18} aria-hidden="true" /> نبحث عن المورد ونرتب التوريد</li>
            <li className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2"><Truck size={18} aria-hidden="true" /> نشحن الطلب ونوصله لك</li>
          </ol>
        </aside>
      </section>
    </div>
  );
}
