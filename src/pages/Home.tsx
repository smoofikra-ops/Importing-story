import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, Pause, Play } from 'lucide-react';
import Stage from '../components/hero/Stage';

const scenes = [
  { label: 'الفكرة', title: 'تبدأ بفكرة منتج', desc: 'أرسل صورة أو رابط أو مواصفات، ونبحث لك عن المورد المناسب.' },
  { label: 'التوريد', title: 'نبحث في أكثر من سوق', desc: 'موردون داخل المملكة وفي الصين وأسواق دولية أخرى، حسب طلبك.' },
  { label: 'التجهيز', title: 'نجهز ونفحص ونشحن', desc: 'نطاق الفحص والتغليف والتوصيل يتحدد في عرض السعر.' },
  { label: 'النمو', title: 'بضاعتك عندك، وتجارتك تكبر', desc: 'تستلم منتجاتك وتركز على البيع، ونعيد الطلب متى احتجت.' },
];

const paths = [
  { path: 'source', title: 'أبحث عن منتج', text: 'عندك فكرة أو عينة وما تعرف من وين تجيبها.', need: ['اسم المنتج أو صورته أو رابطه', 'الكمية التي تحتاجها', 'المواصفات والميزانية التقريبية'], cta: 'اطلب توفير منتج' },
  { path: 'ready', title: 'عندي منتجات جاهزة للشحن', text: 'اشتريت من المورد وتحتاج من يرتب الشحن والتوصيل.', need: ['بلد المصدر', 'عدد الكراتين ووزن الكرتون', 'أبعاد الكرتون بالسنتيمتر'], cta: 'احسب تكلفة شحنتك' },
];

const steps = [
  ['ترسل طلبك', 'تعبئ النموذج وترسله لنا.'],
  ['نراجع ونبحث', 'نتواصل معك لو احتجنا تفاصيل أكثر.'],
  ['يصلك عرض السعر', 'يوضح التكلفة والمدة المتوقعة وما يشمله.'],
  ['بعد موافقتك ننفذ', 'شراء وتجهيز وشحن حسب المتفق عليه.'],
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [away, setAway] = useState(false);
  const story = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let offscreen = false;
    const sync = () => setAway(offscreen || document.hidden);
    const io = new IntersectionObserver(([e]) => { offscreen = !e.isIntersecting; sync(); });
    if (story.current) io.observe(story.current);
    document.addEventListener('visibilitychange', sync);
    const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    root.current?.querySelectorAll('.reveal').forEach(el => rv.observe(el));
    return () => { io.disconnect(); rv.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, []);

  const scene = scenes[index];
  return (
    <div ref={root}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap grid items-center gap-8 py-8 lg:grid-cols-[1.12fr_.88fr] lg:gap-12 lg:py-14">
          <div className="min-w-0">
            <p className="mb-3 text-sm font-medium text-[#a9c4b9]">منصة توريد محلي ودولي للتجار في السعودية</p>
            <h1 id="hero-title">
              <span><i>اطلب المنتج اللي تبحث عنه…</i></span>
              <span><i>ونحن نوفره ونوصله لك.</i></span>
            </h1>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/request?path=source" className="btn btn-sand">أبحث عن منتج <ArrowUpLeft size={18} aria-hidden="true" /></Link>
              <Link to="/request?path=ready" className="btn btn-ghost">عندي منتجات جاهزة للشحن</Link>
            </div>
          </div>

          <div ref={story} className={paused || held || away ? 'paused' : ''}
            onPointerEnter={e => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}>
            <Stage index={index} labels={scenes.map(s => s.title)} />
            <div className="mt-4 flex items-start gap-3">
              <ol className="grid flex-1 grid-cols-4 gap-2" aria-label="مشاهد رحلة الطلب">
                {scenes.map((s, i) => (
                  <li key={s.label}>
                    <button type="button" className="tab w-full" aria-current={i === index ? 'step' : undefined} onClick={() => setIndex(i)}>
                      <span className="bar"><b onAnimationEnd={() => setIndex((i + 1) % scenes.length)} /></span>{s.label}
                    </button>
                  </li>
                ))}
              </ol>
              <button type="button" onClick={() => setPaused(p => !p)} aria-label={paused ? 'تشغيل المشاهد' : 'إيقاف المشاهد'} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 motion-reduce:hidden">
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            </div>
            <div className="grid">
              {scenes.map((s, i) => (
                <div key={s.label} aria-hidden={i !== index} className={'[grid-area:1/1] transition-opacity duration-500 ' + (i === index ? 'opacity-100' : 'invisible opacity-0')}>
                  <h2 className="mt-2 text-lg font-bold">{s.title}</h2>
                  <p className="mt-1 text-sm leading-7 text-[#c2d3cc]">{s.desc}</p>
                </div>
              ))}
            </div>
            <span className="sr-only" aria-live="off">{scene.title}</span>
          </div>
        </div>
      </section>

      <section className="wrap py-12 lg:py-16" aria-labelledby="paths-title">
        <h2 id="paths-title" className="reveal text-2xl font-bold sm:text-3xl">من وين تبدأ؟</h2>
        <div className="mt-6 grid border-y border-[var(--line)] md:grid-cols-2">
          {paths.map((p, i) => (
            <article key={p.path} className={'reveal flex flex-col py-7 ' + (i ? 'border-t border-[var(--line)] md:border-t-0 md:border-r md:pr-10' : 'md:pl-10')}>
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="lead mt-2">{p.text}</p>
              <p className="mt-4 text-sm font-bold text-[var(--sand-ink)]">جهّز معك:</p>
              <ul className="mt-1 mb-6 list-disc pr-5 leading-8">{p.need.map(n => <li key={n}>{n}</li>)}</ul>
              <Link to={'/request?path=' + p.path} className={'btn mt-auto self-start ' + (i ? 'btn-line' : 'btn-primary')}>{p.cta} <ArrowUpLeft size={18} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#eceadd] py-12 lg:py-16" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="reveal text-2xl font-bold sm:text-3xl">كيف نمشي معك</h2>
          <ol className="mt-7 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="reveal border-t-2 border-[var(--green)] pt-4" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="text-sm font-bold text-[var(--sand-ink)]">{`0${i + 1}`}</span>
                <h3 className="mt-1 text-lg font-bold">{t}</h3>
                <p className="mt-1 text-sm leading-7 text-[var(--muted)]">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap reveal flex flex-wrap items-center justify-between gap-4 py-10">
        <p className="max-w-xl text-xl font-bold leading-9">ما أنت متأكد أي خدمة تناسبك؟ اكتب لنا ونوجهك.</p>
        <Link to="/contact" className="btn btn-line">تواصل معنا</Link>
      </section>
    </div>
  );
}
