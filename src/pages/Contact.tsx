import { Link } from 'react-router-dom';
import { getContactPhone, useSettings } from '../hooks/useSettings';

export default function Contact() {
  const { settings } = useSettings();
  const phone = getContactPhone(settings.whatsappNumber);
  return (
    <div className="wrap !max-w-3xl py-8 sm:py-12">
      <h1 className="page-title">تواصل مع نمو تاجر</h1>
      <p className="lead mt-2">للاستفسار عن توريد منتج أو شحنة أو شراكة.</p>
      <dl className="mt-8 border-t border-[var(--line)]">
        <div className="border-b border-[var(--line)] py-5"><dt className="text-sm text-[var(--muted)]">البريد الرسمي</dt><dd><a dir="ltr" className="inline-flex min-h-11 items-center text-xl font-bold underline underline-offset-4" href="mailto:info@nomutajer.com">info@nomutajer.com</a></dd></div>
        {phone && <div className="border-b border-[var(--line)] py-5"><dt className="text-sm text-[var(--muted)]">واتساب</dt><dd><a dir="ltr" className="inline-flex min-h-11 items-center text-xl font-bold underline" href={'https://wa.me/' + phone}>{'+' + phone}</a></dd></div>}
        <div className="border-b border-[var(--line)] py-5"><dt className="text-sm text-[var(--muted)]">الشركة</dt><dd className="font-bold leading-9">شركة صفقات كوم للتسويق، الرياض</dd></div>
      </dl>
      <Link to="/request" className="btn btn-primary mt-8">ابدأ طلبك</Link>
    </div>
  );
}
