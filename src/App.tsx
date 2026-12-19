import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { PackageSearch } from 'lucide-react';
import SiteFooter from './components/layout/SiteFooter';
import PolicyPage from './pages/PolicyPage';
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
        <a className="inline-flex min-h-11 items-center font-bold underline" dir="ltr" href="mailto:info@nomutajer.com">info@nomutajer.com</a>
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
    <div className="flex min-h-screen flex-col bg-[#f7f6ef] text-slate-950">
      <header className="border-b border-[#dce0d5] bg-[#f7f6ef]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-5 py-3 sm:px-8">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-lg font-black"><PackageSearch size={25} className="text-[#315d50]" aria-hidden="true" /> <span className="text-[#183a32]">نمو تاجر</span></Link>
          <nav className="flex flex-wrap items-center gap-x-4 text-sm font-bold" aria-label="القائمة الرئيسية">
            <Link to="/services" className="inline-flex min-h-11 items-center">الخدمات</Link>
            <Link to="/tracking" className="inline-flex min-h-11 items-center">تتبّع شحنتك</Link>
            <Link to="/request" className="inline-flex min-h-11 items-center rounded-md border border-[#315d50] px-3 text-[#204c3e]">ابدأ طلبك</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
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
            <Route path="/policies/:slug" element={<PolicyPage />} />
            <Route path="*" element={<section className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-2xl font-black">الصفحة غير موجودة</h1><Link to="/" className="mt-4 inline-block underline">العودة للرئيسية</Link></section>} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
export default function App() {
  return <BrowserRouter><Site /></BrowserRouter>;
}
