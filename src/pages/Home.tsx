import { ArrowUpLeft, ArrowLeft, PackageSearch, Boxes, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div dir="rtl" className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="grid items-center gap-8 py-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-20">
        <div>
          <div className="mb-6 flex items-center gap-3 text-sm font-medium text-[#315d50]"><span className="h-px w-9 bg-[#a67c42]" /> توريد محلي ودولي للتجار</div>
          <h1 className="text-[clamp(2.4rem,5vw,4.1rem)] font-bold leading-[1.25] tracking-tight text-[#183a32]">منتج تبحث عنه.<br/><span className="text-[#90672f]">نوصله لتجارتك.</span></h1>
          <p className="mt-5 max-w-lg text-base leading-8 text-[#4c5c54] sm:text-lg">من موردين داخل السعودية إلى الصين والأسواق العالمية. نساعدك في العثور على المنتج المناسب، وترتيب التوريد والشحن، من المصدر إلى بابك.</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link to="/request" className="inline-flex min-h-14 items-center gap-5 rounded-md bg-[#204c3e] px-6 font-bold text-white transition-colors hover:bg-[#14382d]">ابدأ طلبك <ArrowUpLeft size={19}/></Link>
            <Link to="/services" className="inline-flex min-h-12 items-center gap-2 font-semibold text-[#204c3e] underline decoration-[#b4bdb2] underline-offset-8 hover:decoration-current">استكشف خدماتنا <ArrowLeft size={16}/></Link>
          </div>
        </div>
        <figure className="relative m-0 overflow-hidden rounded-lg bg-[#e8e9df]">
          <svg viewBox="0 0 520 350" className="block h-auto w-full" role="img" aria-label="رسم توضيحي لمسارات التوريد المحلية والدولية إلى التاجر">
            <defs><pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#cdd2c6" strokeWidth=".6"/></pattern></defs>
            <rect width="520" height="350" fill="#e8e9df"/><rect width="520" height="350" fill="url(#grid)"/>
            <g fill="#c6d0bd" stroke="#aab9a4" strokeWidth="1.2"><path d="M65 70L99 45 150 48 185 70 176 91 146 105 130 145 100 130 80 105Z"/><path d="M145 151L183 166 197 201 178 245 151 280 140 240 149 208 132 179Z"/><path d="M247 70L277 48 319 56 333 43 401 55 454 78 470 109 432 132 403 117 386 149 355 135 335 115 308 119 290 97 257 104Z"/><path d="M252 116L297 118 323 151 303 209 278 240 250 202 235 151Z"/><path d="M402 223L447 211 476 237 464 264 420 268 398 249Z"/></g>
            <g fill="none" stroke="#92713d" strokeWidth="1.8" strokeDasharray="5 6"><path d="M410 102Q365 35 314 151"/><path d="M130 94Q220 12 314 151"/><path d="M278 85Q310 89 314 151"/></g>
            <path d="M314 151Q344 182 314 213" fill="none" stroke="#204c3e" strokeWidth="2"/>
            <g fill="#204c3e"><circle cx="130" cy="94" r="4"/><circle cx="278" cy="85" r="4"/><circle cx="410" cy="102" r="4"/></g>
            <circle cx="314" cy="151" r="13" fill="#204c3e" opacity=".15"/><circle cx="314" cy="151" r="6" fill="#204c3e"/>
            <g transform="translate(274 210)" stroke="#204c3e" strokeWidth="2" strokeLinejoin="round"><path d="M0 22L40 0 80 22 40 44Z" fill="#d9b77d"/><path d="M0 22V65L40 88V44Z" fill="#c49b5b"/><path d="M40 44L80 22V65L40 88Z" fill="#ebd3a9"/><path d="M20 11L60 33V52" fill="none"/></g>
            <g fontSize="12" fill="#315448" fontWeight="600"><text x="410" y="89" textAnchor="middle">الصين</text><text x="314" y="174" textAnchor="middle">السعودية</text><text x="130" y="80" textAnchor="middle">مصادر دولية</text></g>
          </svg>
          <figcaption className="flex items-center justify-between gap-3 border-t border-[#cbd0c4] px-5 py-4 text-sm text-[#315448]"><span className="font-bold">مصادر متعددة. وجهة واحدة.</span><span dir="ltr" className="text-xs tracking-widest">NOMU TAJER</span></figcaption>
        </figure>
      </section>
      <section aria-label="كيف نعمل" className="grid grid-cols-3 divide-x divide-x-reverse divide-[#d5dbd1] border-y border-[#d5dbd1] py-5 mb-10 lg:mb-14">
        {[{Icon:PackageSearch,n:'01',label:'حدد منتجك'},{Icon:Boxes,n:'02',label:'نرتب التوريد'},{Icon:Truck,n:'03',label:'نوصله لك'}].map(({Icon,n,label})=><div key={n} className="flex flex-col items-center gap-2 px-2 text-center sm:flex-row sm:justify-center sm:gap-4"><Icon size={23} strokeWidth={1.5} className="text-[#315d50]"/><span className="text-xs text-[#68796c]">{n}</span><span className="text-sm font-semibold text-[#183a32] sm:text-base">{label}</span></div>)}
      </section>
    </div>
  );
}
