import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { Plane } from 'lucide-react';
import Home from './pages/Home';
import { getContactPhone, useSettings } from './hooks/useSettings';
import './i18n';

const Tracking = lazy(() => import('./pages/Tracking'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Knowledge = lazy(() => import('./pages/Knowledge'));
const Admin = lazy(() => import('./pages/Admin'));
const Calculator = lazy(() => import('./components/home/Calculator'));
const Services = lazy(() => import('./components/home/NewServices'));
const FAQ = lazy(() => import('./components/home/FAQ'));

function Contact() {
  const { settings } = useSettings();
  const phone = getContactPhone(settings.whatsappNumber);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-black">تواصل مع نمو تاجر</h1>
      <p className="mt-3 leading-7">للاستفسار عن توريد منتج أو شراكة، اكتب لنا.</p>
      <div className="mt-4 flex flex-wrap gap-x-5">
        <a className="inline-flex min-h-11 items-center font-bold underline" dir="ltr" href="mailto:smoofikra@gmail.com">smoofikra@gmail.com</a>
        {phone && <a className="inline-flex min-h-11 items-center font-bold underline" dir="ltr" href={'tel:+' + phone}>{'+' + phone}</a>}
      </div>
    </section>
  );
}

function Site() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.documentElement.classList.remove('dark');
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  const legacy: Record<string, string> = { '#services': '/services', '#portfolio': '/services', '#calculator': '/request', '#contact': '/contact' };
  return (
    <div className="min-h-screen bg-[#f8f8f3] text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 py-2 sm:px-6">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-lg font-black"><Plane size={19} aria-hidden="true" /> نمو تاجر</Link>
          <nav className="flex flex-wrap items-center gap-x-4 text-sm font-bold" aria-label="القائمة الرئيسية">
            <Link to="/services" className="inline-flex min-h-11 items-center">الخدمات</Link>
            <Link to="/tracking" className="inline-flex min-h-11 items-center">تتبّع شحنتك</Link>
            <Link to="/request" className="inline-flex min-h-11 items-center text-[#795017]">ابدأ طلبك</Link>
          </nav>
        </div>
      </header>
      <main>
        <Suspense fallback={<p role="status" className="p-6">جاري التحميل…</p>}>
          <Routes>
            <Route path="/" element={legacy[hash] ? <Navigate replace to={legacy[hash]} /> : <Home />} />
            <Route path="/services" element={<><Services /><FAQ /><div className="mx-auto mb-10 max-w-6xl px-4 text-center"><Link to="/request" className="inline-flex min-h-12 items-center rounded-xl bg-slate-950 px-5 font-bold text-white">ابدأ طلبك</Link></div></>} />
            <Route path="/request" element={<Calculator />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<section className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-2xl font-black">الصفحة غير موجودة</h1><Link to="/" className="mt-4 inline-block underline">العودة للرئيسية</Link></section>} />
          </Routes>
        </Suspense>
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <nav aria-label="روابط إضافية" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 px-4 py-3 text-sm text-slate-700 sm:px-6">
          <Link to="/contact" className="inline-flex min-h-11 items-center font-bold">تواصل معنا</Link>
          <Link to="/dashboard" className="inline-flex min-h-11 items-center">حساب التاجر</Link>
          <Link to="/knowledge" className="inline-flex min-h-11 items-center">أكاديمية نمو تاجر</Link>
        </nav>
      </footer>
    </div>
  );
}
export default function App() {
  return <BrowserRouter><Site /></BrowserRouter>;
}
