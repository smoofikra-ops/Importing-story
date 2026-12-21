import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = [
  ['/services', 'الخدمات'], ['/tracking', 'تتبع الشحنة'], ['/knowledge', 'الأكاديمية'],
  ['/dashboard', 'حساب التاجر'], ['/contact', 'تواصل معنا'],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, []);
  const item = ({ isActive }: { isActive: boolean }) =>
    'inline-flex min-h-11 items-center border-b-2 text-sm font-medium ' + (isActive ? 'border-[var(--sand)] font-bold' : 'border-transparent hover:border-[var(--line)]');
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-lg font-bold"><Logo /> نمو تاجر</Link>
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-6 lg:flex">
          {links.map(([to, t]) => <NavLink key={to} to={to} className={item}>{t}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/request" className="btn btn-primary !min-h-11 !px-4 text-sm">ابدأ طلبك</Link>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-md border border-[var(--line)] lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setOpen(o => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="قائمة الجوال" className="page-enter absolute inset-x-0 top-full border-b border-[var(--line)] bg-[var(--paper)] shadow-lg lg:hidden">
          <div className="wrap grid py-2">
            {links.map(([to, t]) => <NavLink key={to} to={to} className="flex min-h-12 items-center border-b border-[var(--line)] font-medium last:border-0">{t}</NavLink>)}
          </div>
        </nav>
      )}
    </header>
  );
}
