import { FormEvent, useState } from 'react';

const STATUSES = ['تم استلام الطلب', 'جاري البحث عن مورد', 'عرض السعر جاهز', 'بانتظار الموافقة', 'تم الشراء', 'وصلت المستودع', 'قيد الفحص', 'قيد التغليف', 'تم الشحن', 'التخليص الجمركي', 'وصلت الرياض', 'في الطريق إليك', 'تم التسليم'];

export default function Tracking() {
  const [value, setValue] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'empty' | 'missing' | 'offline'>('idle');
  const [found, setFound] = useState<{ trackingNumber: string; statusId: string; date?: string } | null>(null);

  const search = async (e: FormEvent) => {
    e.preventDefault();
    const id = value.trim();
    setFound(null);
    if (!id) return setState('empty');
    setState('busy');
    try {
      const res = await fetch(`/api/tracking/${encodeURIComponent(id)}`);
      if (!res.headers.get('content-type')?.includes('json')) return setState('offline');
      if (res.status === 404) return setState('missing');
      if (!res.ok) return setState('offline');
      setFound(await res.json());
      setState('idle');
    } catch { setState('offline'); }
  };

  const mail = `mailto:info@nomutajer.com?subject=${encodeURIComponent('استفسار عن حالة طلب ' + value.trim())}`;
  return (
    <div className="wrap !max-w-3xl py-8 sm:py-12">
      <h1 className="page-title">تتبع شحنتك</h1>
      <p className="lead mt-2">أدخل رقم الطلب أو رقم التتبع.</p>
      <form onSubmit={search} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="track" className="sr-only">رقم التتبع</label>
        <input id="track" className="field text-left" dir="ltr" value={value} onChange={e => setValue(e.target.value)} placeholder="TRK-000000" aria-invalid={state === 'empty'} />
        <button type="submit" className="btn btn-primary" disabled={state === 'busy'}>{state === 'busy' ? 'جاري البحث…' : 'تتبع'}</button>
      </form>
      <div role="status" className="mt-5">
        {state === 'empty' && <p className="font-bold text-[#b3261e]">اكتب رقم التتبع أولًا.</p>}
        {(state === 'missing' || state === 'offline') && (
          <div className="rounded-md border border-[var(--line)] bg-white p-5">
            <p className="font-bold">{state === 'missing' ? 'لم نجد طلبًا بهذا الرقم.' : 'التتبع الآلي غير متاح حاليًا.'}</p>
            <p className="lead mt-1">راسلنا برقم طلبك ونرد عليك بحالته.</p>
            <a className="btn btn-line mt-3" href={mail}>استفسر بالبريد</a>
          </div>
        )}
        {found && (
          <div className="rounded-md border border-[var(--line)] bg-white p-5">
            <p className="font-bold">الطلب <bdi dir="ltr">{found.trackingNumber}</bdi>: {STATUSES[Number(found.statusId) - 1] ?? 'قيد المعالجة'}</p>
            {found.date && <p className="lead mt-1">آخر تحديث: <bdi dir="ltr">{found.date}</bdi></p>}
          </div>
        )}
      </div>
    </div>
  );
}
