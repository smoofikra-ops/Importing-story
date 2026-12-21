import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpLeft, ArrowLeft, Pause, Play, PackageSearch, Boxes, Truck } from 'lucide-react';

const photos = [
 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&w=1400&q=80',
 'https://images.unsplash.com/photo-1586528116311-ad8ed7c83a56?auto=format&fit=crop&w=1400&q=80',
 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=80',
 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1400&q=80'
];
const scenes = [
 {label:'الفكرة',title:'عندك فكرة لمنتج؟',accent:'خلنا نحولها إلى فرصة.',desc:'شاركنا مواصفات المنتج أو رابطه، ونساعدك في البحث عن المورد المناسب.'},
 {label:'التوريد',title:'مصادر متعددة.',accent:'خيارات أوسع لتجارتك.',desc:'من داخل المملكة والصين والأسواق العالمية، نبحث عن خيارات تناسب احتياجك.'},
 {label:'التوصيل',title:'من المصدر إلى بابك.',accent:'نهتم بكل خطوة.',desc:'ننسق التوريد والفحص والشحن وفق تفاصيل طلبك وعرض السعر.'},
 {label:'النمو',title:'ركز على تجارتك.',accent:'وخل التوريد علينا.',desc:'من أول منتج إلى توسع متجرك، نساعدك في توفير بضاعتك.'}
];
export default function Home() {
 const [index,setIndex]=useState(0);
 const [paused,setPaused]=useState(false);
 const [hover,setHover]=useState(false);
 const [visible,setVisible]=useState(!document.hidden);
 const [failed,setFailed]=useState<Record<number,boolean>>({});
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll();
 useEffect(()=>{const fn=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',fn);return()=>document.removeEventListener('visibilitychange',fn)},[]);
 useEffect(()=>{if(paused||hover||reduced||!visible)return;const timer=window.setTimeout(()=>setIndex(i=>(i+1)%scenes.length),6000);return()=>window.clearTimeout(timer)},[index,paused,hover,reduced,visible]);
 const scene=scenes[index];
 return <div dir="rtl" className="mx-auto max-w-6xl px-5 sm:px-8 text-[#173e32]">
 <motion.div aria-hidden="true" style={{scaleX:scrollYProgress,transformOrigin:'right'}} className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[#a17b42]"/>
 <section aria-label="رحلة نمو التاجر" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={()=>setHover(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHover(false)}} className="py-8 lg:py-12">
 <div className="grid items-center gap-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
 <div className="min-w-0">
 <h1 className="mb-5 text-sm font-semibold text-[#315d50]">نمو تاجر — توريد محلي ودولي للتجار</h1>
 <div className="min-h-[190px] sm:min-h-[205px] lg:min-h-[250px]">
 <AnimatePresence mode="wait" initial={false}><motion.div key={index} initial={{opacity:0,y:reduced?0:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-6}} transition={{duration:reduced?0:.28}}>
 <h2 className="text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.3] tracking-tight">{scene.title}<br/><span className="text-[#90672f]">{scene.accent}</span></h2>
 <p className="mt-4 max-w-lg text-base leading-8 text-[#4c5c54]">{scene.desc}</p>
 </motion.div></AnimatePresence></div>
 <div className="flex flex-wrap items-center gap-5"><Link to="/request" className="inline-flex min-h-12 items-center gap-4 rounded-md bg-[#204c3e] px-5 font-bold text-white transition-colors hover:bg-[#14382d]">ابدأ طلبك <ArrowUpLeft size={18}/></Link><Link to="/services" className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-8">استكشف خدماتنا <ArrowLeft size={16}/></Link></div>
 </div>
 <figure className="relative m-0 overflow-hidden rounded-lg bg-[#204c3e] aspect-[4/3] sm:aspect-[16/10]">
 {photos.map((src,i)=><motion.img key={src} src={src} alt="" aria-hidden="true" onError={()=>setFailed(s=>({...s,[i]:true}))} initial={false} animate={{opacity:index===i&&!failed[i]?1:0,scale:reduced?1:index===i?1.035:1}} transition={{opacity:{duration:reduced?0:.55},scale:{duration:reduced?0:6}}} className="absolute inset-0 h-full w-full object-cover" />)}
 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/>
 <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white"><span className="text-lg font-semibold">{scene.label}</span><span dir="ltr" className="text-sm tracking-widest">{String(index+1).padStart(2,'0')} / 04</span></figcaption>
 </figure></div>
 <div className="mt-5 flex items-center gap-3"><div className="grid flex-1 grid-cols-4 gap-3" aria-label="مشاهد الرحلة">{scenes.map((s,i)=><button type="button" key={s.label} onClick={()=>setIndex(i)} aria-pressed={i===index} className="min-h-11 text-right text-sm font-medium"><span className={'mb-2 block h-[3px] overflow-hidden rounded '+(i===index?'bg-[#a17b42]':'bg-[#d5dbd1]')}/>{s.label}</button>)}</div>{!reduced&&<button type="button" aria-label={paused?'تشغيل المشاهد':'إيقاف المشاهد'} onClick={()=>setPaused(p=>!p)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#c5cec2]">{paused?<Play size={17}/>:<Pause size={17}/>}</button>}</div>
 </section>
 <section className="border-t border-[#d5dbd1] py-7 lg:py-9"><h2 className="mb-5 text-xl font-bold sm:text-2xl">وش تحتاج لتجارتك اليوم؟</h2><div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
 {[{path:'source',title:'أبحث عن منتج',desc:'ساعدني في العثور على المنتج والمورد المناسب.',cta:'اطلب توفير منتج',Icon:PackageSearch},{path:'ready',title:'عندي منتجات جاهزة',desc:'أحتاج إلى ترتيب الشحن والتوصيل.',cta:'احسب تكلفة شحنتك',Icon:Truck}].map(({path,title,desc,cta,Icon})=><Link key={path} to={'/request?path='+path} className="group flex items-start gap-4 border border-[#d5dbd1] bg-white/50 p-5 rounded-lg transition-colors hover:bg-white"><Icon size={28} strokeWidth={1.5} className="shrink-0"/><div className="flex-1"><h3 className="text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#526259]">{desc}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold">{cta}<ArrowUpLeft size={16} className="transition-transform motion-safe:group-hover:-translate-x-1"/></span></div></Link>)}
 </div></section>
 <section aria-label="كيف نعمل" className="grid grid-cols-3 border-y border-[#d5dbd1] py-5">{[{Icon:PackageSearch,label:'حدد منتجك'},{Icon:Boxes,label:'نرتب التوريد'},{Icon:Truck,label:'نوصله لك'}].map(({Icon,label},i)=><div key={label} className="flex flex-col items-center gap-2 px-2 text-center sm:flex-row sm:justify-center"><Icon size={22} strokeWidth={1.5}/><span className="text-xs text-[#68796c]">0{i+1}</span><span className="text-sm font-semibold">{label}</span></div>)}</section>
 <section className="my-7 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[#173e32] p-6 text-white"><h2 className="text-xl font-bold">جاهز تبدأ خطوتك القادمة؟</h2><Link to="/request" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[#e5d4b0] px-5 font-bold text-[#173e32]">ابدأ طلبك الآن <ArrowUpLeft size={18}/></Link></section>
 </div>
}
