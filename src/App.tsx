import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, useRef } from 'react';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import Home from './pages/Home';
import seo from './lib/seo.json';

const Request = lazy(() => import('./pages/Request'));
const Services = lazy(() => import('./pages/Services'));
const Tracking = lazy(() => import('./pages/Tracking'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Knowledge = lazy(() => import('./pages/Knowledge'));
const Contact = lazy(() => import('./pages/Contact'));
const Admin = lazy(() => import('./pages/Admin'));
const PolicyPage = lazy(() => import('./pages/PolicyPage'));

const legacy: Record<string, string> = { '#services': '/services', '#portfolio': '/services', '#calculator': '/request', '#contact': '/contact' };

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { ro.disconnect(); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <div id="progress" ref={bar} aria-hidden="true" />;
}

export function Site() {
  const { pathname, hash } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const [title, description] = (seo as unknown as Record<string, [string, string]>)[pathname] ?? ['الصفحة غير موجودة | نمو تاجر', ''];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://www.nomutajer.com' + pathname);
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:bg-white focus:p-3">تخطَّ إلى المحتوى</a>
      <ScrollProgress />
      <SiteHeader />
      <main id="main" className="min-h-[70vh] flex-1">
        <Suspense fallback={<p role="status" className="wrap py-10">جاري التحميل…</p>}>
          <div key={pathname} className={pathname === '/' ? undefined : 'page-enter'}>
            <Routes>
              <Route path="/" element={legacy[hash] ? <Navigate replace to={legacy[hash]} /> : <Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/request" element={<Request />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/knowledge" element={<Knowledge />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/policies/:slug" element={<PolicyPage />} />
              <Route path="*" element={<section className="wrap py-12"><h1 className="page-title">الصفحة غير موجودة</h1><Link to="/" className="btn btn-line mt-4">العودة للرئيسية</Link></section>} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
export default function App() {
  return <BrowserRouter><Site /></BrowserRouter>;
}
