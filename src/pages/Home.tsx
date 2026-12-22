import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpLeft, ArrowLeft, Pause, Play, PackageSearch, Boxes, Truck } from 'lucide-react';

const DESKTOP_VIDEO = 'https://k.top4top.io/m_3850squlp1.mp4';
const MOBILE_VIDEO = 'https://nmolabs-cdn.b-cdn.net/nomu-tajer/public/media/hero/mobile/nomu-tajer-hero-mobile.mp4';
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
 const [isMobile,setIsMobile]=useState(()=>typeof window!=='undefined'?window.innerWidth<768:false);
 const [videoSrc,setVideoSrc]=useState(()=>typeof window!=='undefined'&&window.innerWidth<768?MOBILE_VIDEO:DESKTOP_VIDEO);
 const videoRef=useRef<HTMLVideoElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll();
 useEffect(()=>{const fn=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',fn);return()=>document.removeEventListener('visibilitychange',fn)},[]);
 useEffect(()=>{const onResize=()=>setIsMobile(window.innerWidth<768);window.addEventListener('resize',onResize);return()=>window.removeEventListener('resize',onResize)},[]);
 useEffect(()=>{setVideoSrc(isMobile?MOBILE_VIDEO:DESKTOP_VIDEO)},[isMobile]);
 useEffect(()=>{
  const video=videoRef.current;
  if(!video)return;
  video.playbackRate=1.15;
  if(paused||reduced||!visible){video.pause();}
  else{video.play().catch(()=>{});}
 },[videoSrc,paused,reduced,visible]);
 useEffect(()=>{if(paused||hover||reduced||!visible)return;const timer=window.setTimeout(()=>setIndex(i=>(i+1)%scenes.length),6000);return()=>window.clearTimeout(timer)},[index,paused,hover,reduced,visible]);
 const scene=scenes[index];
 return <div dir="rtl" className="text-[#173e32]">
 <motion.div aria-hidden="true" style={{scaleX:scrollYProgress,transformOrigin:'right'}} className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[#a17b42]"/>
 <section aria-label="رحلة نمو التاجر" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={()=>setHover(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHover(false)}} className="relative w-full overflow-hidden bg-[#f7f6ef]">
 <video key={videoSrc} ref={videoRef} src={videoSrc} autoPlay={!reduced} loop muted playsInline preload="auto" aria-hidden="true" onError={()=>{if(videoSrc!==DESKTOP_VIDEO)setVideoSrc(DESKTOP_VIDEO)}} className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35" />
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#f7f6ef]/75 via-[#f7f6ef]/40 to-transparent" />
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#f7f6ef]/25 lg:bg-transparent" />
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f7f6ef] via-transparent to-[#f7f6ef]/20" />
 <div className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:py-20">
 <div className="max-w-2xl">
 <h1 className="mb-5 text-sm font-semibold text-[#315d50]">نمو تاجر — توريد محلي ودولي للتجار</h1>
 <div className="min-h-[190px] sm:min-h-[205px] lg:min-h-[250px]">
 <AnimatePresence mode="wait" initial={false}><motion.div key={index} initial={{opacity:0,y:reduced?0:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-6}} transition={{duration:reduced?0:.28}}>
 <h2 className="text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.3] tracking-tight">{scene.title}<br/><span className="text-[#90672f]">{scene.accent}</span></h2>
 <p className="mt-4 max-w-lg text-base leading-8 text-[#4c5c54]">{scene.desc}</p>
 </motion.div></AnimatePresence></div>
 <div className="flex flex-wrap items-center gap-5"><Link to="/request" className="inline-flex min-h-12 items-center gap-4 rounded-md bg-[#204c3e] px-5 font-bold text-white transition-colors hover:bg-[#14382d]">ابدأ طلبك <ArrowUpLeft size={18}/></Link><Link to="/services" className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-8">استكشف خدماتنا <ArrowLeft size={16}/></Link></div>
 </div>
 <div className="mt-8 flex items-center justify-between text-[#173e32]"><span className="text-base font-semibold sm:text-lg">{scene.label}</span><span dir="ltr" className="text-sm font-medium tracking-widest text-[#315d50]">{String(index+1).padStart(2,'0')} / 04</span></div>
 <div className="mt-3 flex items-center gap-3"><div className="grid flex-1 grid-cols-4 gap-3" aria-label="مشاهد الرحلة">{scenes.map((s,i)=><button type="button" key={s.label} onClick={()=>setIndex(i)} aria-pressed={i===index} className="min-h-11 text-right text-sm font-medium"><span className={'mb-2 block h-[3px] overflow-hidden rounded '+(i===index?'bg-[#a17b42]':'bg-[#d5dbd1]')}/>{s.label}</button>)}</div>{!reduced&&<button type="button" aria-label={paused?'تشغيل المشاهد':'إيقاف المشاهد'} onClick={()=>setPaused(p=>!p)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#c5cec2] bg-[#f7f6ef]/70 backdrop-blur-sm">{paused?<Play size={17}/>:<Pause size={17}/>}</button>}</div>
 </div>
 </section>
 <div className="mx-auto max-w-6xl px-5 sm:px-8">
 <section className="border-t border-[#d5dbd1] py-7 lg:py-9"><h2 className="mb-5 text-xl font-bold sm:text-2xl">وش تحتاج لتجارتك اليوم؟</h2><div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
 {[{path:'source',title:'أبحث عن منتج',desc:'ساعدني في العثور على المنتج والمورد المناسب.',cta:'اطلب توفير منتج',Icon:PackageSearch},{path:'ready',title:'عندي منتجات جاهزة',desc:'أحتاج إلى ترتيب الشحن والتوصيل.',cta:'احسب تكلفة شحنتك',Icon:Truck}].map(({path,title,desc,cta,Icon})=><Link key={path} to={'/request?path='+path} className="group flex items-start gap-4 border border-[#d5dbd1] bg-white/50 p-5 rounded-lg transition-colors hover:bg-white"><Icon size={28} strokeWidth={1.5} className="shrink-0"/><div className="flex-1"><h3 className="text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#526259]">{desc}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold">{cta}<ArrowUpLeft size={16} className="transition-transform motion-safe:group-hover:-translate-x-1"/></span></div></Link>)}
 </div></section>
 <section aria-label="كيف نعمل" className="grid grid-cols-3 border-y border-[#d5dbd1] py-5">{[{Icon:PackageSearch,label:'حدد منتجك'},{Icon:Boxes,label:'نرتب التوريد'},{Icon:Truck,label:'نوصله لك'}].map(({Icon,label},i)=><div key={label} className="flex flex-col items-center gap-2 px-2 text-center sm:flex-row sm:justify-center"><Icon size={22} strokeWidth={1.5}/><span className="text-xs text-[#68796c]">0{i+1}</span><span className="text-sm font-semibold">{label}</span></div>)}</section>
 <section className="my-7 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[#173e32] p-6 text-white"><h2 className="text-xl font-bold">جاهز تبدأ خطوتك القادمة؟</h2><Link to="/request" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[#e5d4b0] px-5 font-bold text-[#173e32]">ابدأ طلبك الآن <ArrowUpLeft size={18}/></Link></section>
 </div>
 </div>
}
