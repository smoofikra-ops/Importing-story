import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getContactPhone, useSettings } from '../hooks/useSettings';
import { estimate, ORIGINS, OriginId, AIR_LIMIT_KG } from '../lib/pricing';

const CATEGORIES = ['إلكترونيات', 'ملابس', 'أدوات منزلية', 'معدات مطاعم', 'معدات مصانع', 'قطع غيار', 'بلاستيك وتغليف', 'منتجات عناية', 'منتجات تجميل', 'إكسسوارات', 'ألعاب', 'منتجات أخرى'];
const STEPS = ['المنتج', 'التفاصيل', 'بياناتك'];
type Path = 'source' | 'ready';

const latin = (v: string) => v.replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace('٫', '.');
const num = (v: string) => Number(latin(v)) || 0;

const empty = {
  category: '', productName: '', origin: 'cn' as OriginId, quantity: '', budget: '', specs: '', link: '', acceptAlternatives: 'نعم',
  cartons: '', length: '', width: '', height: '', weight: '', readiness: 'جاهزة للشحن', supplierCity: '',
  name: '', phone: '', city: '', notes: '',
};
type Data = typeof empty;
type Errors = Partial<Record<keyof Data, string>>;

function validate(step: number, path: Path, d: Data): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!d.category) e.category = 'اختر التصنيف';
    if (!d.productName.trim()) e.productName = 'اكتب اسم المنتج أو وصفًا قصيرًا';
  } else if (step === 1) {
    if (path === 'source') {
      if (!d.quantity.trim()) e.quantity = 'اكتب الكمية المطلوبة';
    } else {
      if (!(num(d.cartons) >= 1 && Number.isInteger(num(d.cartons)))) e.cartons = 'عدد صحيح، 1 أو أكثر';
      (['length', 'width', 'height', 'weight'] as const).forEach(k => { if (!(num(d[k]) > 0)) e[k] = 'أدخل رقمًا أكبر من صفر'; });
    }
  } else {
    if (d.name.trim().length < 2) e.name = 'اكتب اسمك';
    if (latin(d.phone).replace(/\D/g, '').length < 9) e.phone = 'اكتب رقم جوال صحيح، مثل 05XXXXXXXX';
    if (d.city.trim().length < 2) e.city = 'اكتب مدينة التسليم';
  }
  return e;
}

export default function RequestPage() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('path');
  const path: Path | null = raw === 'source' || raw === 'ready' ? raw : null;
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [copied, setCopied] = useState('');
  const { settings } = useSettings();
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  useEffect(() => { setStep(0); setErrors({}); }, [path]);
  useEffect(() => { if (moved.current) { heading.current?.focus(); heading.current?.scrollIntoView({ block: 'nearest' }); } }, [step]);

  const set = (k: keyof Data, v: string) => { setData(d => ({ ...d, [k]: v })); setErrors(e => ({ ...e, [k]: undefined })); };
  const choose = (p: Path) => setParams({ path: p }, { replace: true });

  const next = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(step, path!, data);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    moved.current = true;
    setStep(s => s + 1);
  };
  const back = () => { moved.current = true; setStep(s => s - 1); };

  const field = (k: keyof Data, label: string, props: { type?: string; inputMode?: 'numeric' | 'decimal' | 'tel' | 'url'; placeholder?: string; ltr?: boolean; optional?: boolean; area?: boolean; autoComplete?: string } = {}) => {
    const { ltr, optional, area, ...rest } = props;
    const common = {
      id: 'f-' + k, name: k, value: data[k], className: 'field' + (ltr ? ' text-left' : ''), dir: ltr ? 'ltr' : undefined,
      'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined,
      onChange: (ev: { target: { value: string } }) => set(k, ev.target.value),
    };
    return (
      <div>
        <label htmlFor={'f-' + k} className="mb-1 block text-sm font-bold">{label}{optional && <span className="font-normal text-[var(--muted)]"> (اختياري)</span>}</label>
        {area ? <textarea rows={3} {...common} placeholder={rest.placeholder} /> : <input {...common} {...rest} />}
        {errors[k] && <p id={`e-${k}`} className="mt-1 text-sm font-medium text-[#b3261e]">{errors[k]}</p>}
      </div>
    );
  };
  const select = (k: keyof Data, label: string, options: readonly (readonly [string, string])[]) => (
    <div>
      <label htmlFor={'f-' + k} className="mb-1 block text-sm font-bold">{label}</label>
      <select id={'f-' + k} className="field" value={data[k]} onChange={e => set(k, e.target.value)}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
  );

  const originLabel = ORIGINS.find(o => o.id === data.origin)!.label;
  const est = estimate({ origin: data.origin, cartons: num(data.cartons), length: num(data.length), width: num(data.width), height: num(data.height), weight: num(data.weight), pricePerKg: settings.pricePerKg });

  const lines = path === null ? [] : [
    path === 'source' ? 'السلام عليكم، أرغب في توفير منتج عن طريق نمو تاجر.' : 'السلام عليكم، أرغب في شحن منتجات جاهزة عن طريق نمو تاجر.',
    '', `الاسم: ${data.name}`, `الجوال: ${latin(data.phone)}`, `مدينة التسليم: ${data.city}`,
    '', `التصنيف: ${data.category}`, `المنتج: ${data.productName}`,
    ...(path === 'source'
      ? [`الكمية: ${data.quantity}`, data.budget ? `الميزانية التقريبية: ${data.budget}` : null, data.specs ? `المواصفات: ${data.specs}` : null, data.link ? `رابط مشابه: ${data.link}` : null, `أقبل البدائل: ${data.acceptAlternatives}`]
      : [`بلد المصدر: ${originLabel}`, data.supplierCity ? `مدينة المورد: ${data.supplierCity}` : null, `الجاهزية: ${data.readiness}`, `عدد الكراتين: ${num(data.cartons)}`,
         `أبعاد الكرتون: ${num(data.length)}×${num(data.width)}×${num(data.height)} سم`, `وزن الكرتون: ${num(data.weight)} كجم`, `الوزن المعتمد: ${est.chargeable.toFixed(2)} كجم`,
         est.cost !== null ? `التكلفة التقديرية للشحن: ${est.cost.toFixed(2)} ريال` : 'التكلفة: تحتاج عرض سعر مخصص']),
    data.notes ? `ملاحظات: ${data.notes}` : null,
  ].filter((l): l is string => l !== null);
  const message = lines.filter((l, i) => l !== '' || lines[i - 1] !== '').join('\n');
  const phone = getContactPhone(settings.whatsappNumber);
  const href = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : `mailto:info@nomutajer.com?subject=${encodeURIComponent('طلب عرض سعر | نمو تاجر')}&body=${encodeURIComponent(message)}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied('تم النسخ. الصقه في رسالة إلى info@nomutajer.com'); }
    catch { setCopied('تعذر النسخ التلقائي. حدد النص أدناه وانسخه يدويًا.'); }
  };

  const title = path === 'source' ? 'طلب توفير منتج' : path === 'ready' ? 'شحن منتجات جاهزة' : 'ابدأ طلبك';
  const summary: [string, string][] = [['الوزن الفعلي', `${est.actual.toFixed(1)} كجم`], ['الوزن الحجمي', `${est.volumetric.toFixed(1)} كجم`], ['الوزن المعتمد', `${est.chargeable.toFixed(1)} كجم`]];
  const choice = (p: Path, t: string, d: string): ReactNode => (
    <button type="button" onClick={() => choose(p)} className="group flex w-full flex-col items-start border-b border-[var(--line)] py-6 text-right hover:bg-white">
      <span className="text-xl font-bold">{t}</span><span className="mt-1 text-[var(--muted)]">{d}</span>
    </button>
  );

  return (
    <div className="wrap !max-w-3xl py-8 sm:py-12">
      <h1 className="page-title">{title}</h1>
      {path === null ? (
        <div className="mt-6 border-t border-[var(--line)]">
          {choice('source', 'أبحث عن منتج', 'نوفره لك من المورد المناسب ثم نرتب توصيله.')}
          {choice('ready', 'عندي منتجات جاهزة للشحن', 'احسب تقدير الشحن وأرسل طلبك.')}
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm">
            <button type="button" className="min-h-11 font-bold text-[var(--green)] underline underline-offset-4" onClick={() => choose(path === 'source' ? 'ready' : 'source')}>
              {path === 'source' ? 'عندك منتجات جاهزة؟ انتقل للشحن' : 'تبحث عن منتج؟ انتقل للتوفير'}
            </button>
          </p>
          <ol className="mt-3 grid grid-cols-4 gap-2" aria-label="خطوات الطلب">
            {[...STEPS, 'الإرسال'].map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined} className={'border-t-[3px] pt-2 text-sm ' + (i <= step ? 'border-[var(--green)] font-bold' : 'border-[var(--line)] text-[var(--muted)]')}>{s}</li>
            ))}
          </ol>
          <form ref={form} noValidate onSubmit={next} className="mt-6 rounded-md border border-[var(--line)] bg-white p-4 sm:p-7">
            <h2 ref={heading} tabIndex={-1} className="mb-4 scroll-mt-24 text-xl font-bold outline-none">{['وش المنتج؟', path === 'source' ? 'تفاصيل الطلب' : 'تفاصيل الشحنة', 'كيف نتواصل معك؟', 'راجع طلبك وأرسله'][step]}</h2>
            <div key={step} className="page-enter grid gap-4">
              {step === 0 && <>
                {path === 'ready' && select('origin', 'بلد المصدر', ORIGINS.map(o => [o.id, o.label] as const))}
                <fieldset aria-describedby={errors.category ? 'e-category' : undefined}>
                  <legend className="mb-2 text-sm font-bold">التصنيف</legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {CATEGORIES.map(c => (
                      <label key={c} className="flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-[#bcc4b6] px-2 text-center text-sm has-checked:border-[var(--green)] has-checked:bg-[var(--green)] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-[#b98a3a]">
                        <input type="radio" name="category" className="sr-only" checked={data.category === c} aria-invalid={!!errors.category} onChange={() => set('category', c)} />{c}
                      </label>
                    ))}
                  </div>
                  {errors.category && <p id="e-category" className="mt-1 text-sm font-medium text-[#b3261e]">{errors.category}</p>}
                </fieldset>
                {field('productName', 'اسم المنتج أو وصف مختصر', { placeholder: 'مثال: أكواب ورقية مطبوعة' })}
              </>}
              {step === 1 && path === 'source' && <>
                <div className="grid gap-4 sm:grid-cols-2">{field('quantity', 'الكمية المطلوبة', { placeholder: 'مثال: 500 حبة' })}{field('budget', 'الميزانية التقريبية', { optional: true, placeholder: 'مثال: 10,000 ريال' })}</div>
                {field('specs', 'المواصفات', { optional: true, area: true, placeholder: 'اللون، المقاس، الخامة، الطباعة…' })}
                {field('link', 'رابط منتج مشابه', { optional: true, type: 'url', ltr: true, placeholder: 'https://' })}
                {select('acceptAlternatives', 'تقبل بدائل مشابهة؟', [['نعم', 'نعم'], ['لا', 'لا']])}
              </>}
              {step === 1 && path === 'ready' && <>
                {field('cartons', 'عدد الكراتين', { inputMode: 'numeric', placeholder: 'مثال: 5' })}
                <div className="grid grid-cols-2 gap-3">
                  {field('length', 'الطول (سم)', { inputMode: 'decimal' })}{field('width', 'العرض (سم)', { inputMode: 'decimal' })}
                  {field('height', 'الارتفاع (سم)', { inputMode: 'decimal' })}{field('weight', 'وزن الكرتون (كجم)', { inputMode: 'decimal' })}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">{select('readiness', 'جاهزية المنتجات', [['جاهزة للشحن', 'جاهزة للشحن'], ['قيد التجهيز', 'قيد التجهيز']])}{field('supplierCity', 'مدينة المورد', { optional: true })}</div>
              </>}
              {step === 2 && <>
                {field('name', 'الاسم', { autoComplete: 'name' })}
                {field('phone', 'رقم الجوال', { type: 'tel', ltr: true, autoComplete: 'tel', placeholder: '05XXXXXXXX' })}
                {field('city', 'مدينة التسليم', { autoComplete: 'address-level2', placeholder: 'الرياض، جدة، الدمام…' })}
                {field('notes', 'ملاحظات', { optional: true, area: true })}
              </>}
              {step === 3 && <>
                {path === 'ready' && (
                  <div>
                    <dl className="border-y border-[var(--line)]">{summary.map(([k, v]) => <div key={k} className="flex justify-between border-b border-[var(--line)] py-2 last:border-0"><dt>{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
                    <div className="mt-4 rounded-md bg-[var(--ink)] p-5 text-center text-white">
                      {est.cost !== null ? <>
                        <p className="text-sm text-[#c2d3cc]">تقدير الشحن الجوي من الصين</p>
                        <p className="my-1 text-4xl font-bold text-[var(--sand)]" data-testid="cost">{Math.round(est.cost).toLocaleString('en-US')} ريال</p>
                        <p className="text-xs leading-6 text-[#c2d3cc]">لا يشمل الفحص أو التوصيل الداخلي. السعر النهائي في عرض السعر.</p>
                      </> : <p className="font-bold leading-8">{est.overLimit ? `الوزن أكثر من ${AIR_LIMIT_KG} كجم. نرسل لك حلًا مناسبًا بعرض سعر.` : 'لا يوجد سعر معتمد في الحاسبة لهذا المصدر. نرسل لك عرض سعر مخصص.'}</p>}
                    </div>
                  </div>
                )}
                <details className="rounded-md border border-[var(--line)] p-3"><summary className="min-h-8 cursor-pointer font-bold">نص الرسالة</summary><pre className="mt-2 whitespace-pre-wrap font-[inherit] text-sm leading-7" data-testid="message">{message}</pre></details>
                <p className="text-sm text-[var(--muted)]">لا يُرسل طلبك حتى تضغط «إرسال» داخل {phone ? 'واتساب' : 'تطبيق البريد'}.</p>
              </>}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4">
              {step < 3 && <button type="submit" className="btn btn-primary">{step === 2 ? 'راجع الطلب' : 'التالي'}</button>}
              {step === 3 && <>
                <a className="btn btn-primary" href={href} target={phone ? '_blank' : undefined} rel="noopener noreferrer">{phone ? 'إرسال عبر واتساب' : 'إرسال عبر البريد'}</a>
                <button type="button" className="btn btn-line" onClick={copy}>نسخ نص الطلب</button>
              </>}
              {step > 0 && <button type="button" className="btn" onClick={back}>السابق</button>}
              <p role="status" className="w-full text-sm font-medium">{step === 3 ? copied : ''}</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
