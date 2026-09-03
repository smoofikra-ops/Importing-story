import React, { useRef, useEffect, useState, useMemo } from 'react';
import { 
  Package, 
  ShieldCheck, 
  Warehouse, 
  Plane, 
  MapPin, 
  Truck, 
  Store,
  CheckCircle2
} from 'lucide-react';

export interface StoryStage {
  id: string;
  name: string;
  subtext: string;
  targetProgress: number; // 0.0 to 1.0
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  glowColor: string;
}

export const JOURNEY_STAGES: StoryStage[] = [
  {
    id: 'source',
    name: 'المصدر / المورد',
    subtext: 'اختيار وتدقيق المصانع',
    targetProgress: 0.04,
    icon: Package,
    accentColor: '#0F766E',
    glowColor: 'rgba(15, 118, 110, 0.12)'
  },
  {
    id: 'inspection',
    name: 'فحص الجودة',
    subtext: 'مطابقة المعايير وفحص العينات',
    targetProgress: 0.20,
    icon: ShieldCheck,
    accentColor: '#0D9488',
    glowColor: 'rgba(13, 148, 136, 0.14)'
  },
  {
    id: 'packing',
    name: 'التجميع والتغليف',
    subtext: 'حماية وتجهيز الشحنات المجمعة',
    targetProgress: 0.38,
    icon: Warehouse,
    accentColor: '#C89B3C',
    glowColor: 'rgba(200, 155, 60, 0.14)'
  },
  {
    id: 'air_freight',
    name: 'الشحن الجوي السريع',
    subtext: 'رحلة الشحن الجوي المباشر',
    targetProgress: 0.58,
    icon: Plane,
    accentColor: '#0E7490',
    glowColor: 'rgba(14, 116, 144, 0.16)'
  },
  {
    id: 'riyadh',
    name: 'الرياض - التخليص والمستودع',
    subtext: 'وصول الشحنة حي السلي',
    targetProgress: 0.77,
    icon: MapPin,
    accentColor: '#0F766E',
    glowColor: 'rgba(15, 118, 110, 0.16)'
  },
  {
    id: 'local_delivery',
    name: 'التوزيع والتوصيل المحلي',
    subtext: 'أسطول النقل السريع لبابك',
    targetProgress: 0.88,
    icon: Truck,
    accentColor: '#0D9488',
    glowColor: 'rgba(13, 148, 136, 0.14)'
  },
  {
    id: 'merchant',
    name: 'متجر التاجر',
    subtext: 'وصلت تجارتك بنجاح',
    targetProgress: 0.97,
    icon: Store,
    accentColor: '#C89B3C',
    glowColor: 'rgba(200, 155, 60, 0.18)'
  }
];

export interface StorytellingBackgroundProps {
  enableSeaFreight?: boolean; // Architected for future sea freight expansion
}

/**
 * StorytellingBackground
 * 
 * Provides:
 * - 3 Subtle background depth layers (Layer 1 Ambient Gradients, Layer 2 Geometry/City, Layer 3 Route + Vehicles + Nodes)
 * - True scroll-driven progress (0.0 to 1.0): scrolling controls position; stopping stops vehicle; reversing reverses vehicle.
 * - getPointAtLength() vehicle position & orientation along curved SVG route
 * - Vehicle morphing: Package -> Inspection -> Airplane -> Delivery Truck -> Storefront
 * - Respects prefers-reduced-motion
 */
export default function StorytellingBackground({ enableSeaFreight = false }: StorytellingBackgroundProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [totalPathLength, setTotalPathLength] = useState(6500);
  const [prefersReduced, setPrefersReduced] = useState(false);

  // Vehicle coordinate & orientation state
  const [vehiclePos, setVehiclePos] = useState({ xPct: 50, yPct: 4, angle: 90 });

  // Measure path length & reduced motion preference
  useEffect(() => {
    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      if (len > 0) setTotalPathLength(len);
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mediaQuery.addEventListener('change', handler);

    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Update vehicle position and scroll progress directly from scroll
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const currentY = window.scrollY || window.pageYOffset || 0;
          const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;
          setScrollProgress(progress);

          // Calculate vehicle position along curved path using getPointAtLength()
          if (pathRef.current && totalPathLength > 0) {
            const currentDist = progress * totalPathLength;
            const pt = pathRef.current.getPointAtLength(currentDist);

            // Sample nearby points to calculate tangent angle
            const sampleDist = 6;
            const ptAhead = pathRef.current.getPointAtLength(Math.min(totalPathLength, currentDist + sampleDist));
            const ptBehind = pathRef.current.getPointAtLength(Math.max(0, currentDist - sampleDist));

            const dx = ptAhead.x - ptBehind.x;
            const dy = ptAhead.y - ptBehind.y;
            const angle = Math.atan2(dy, dx) * (180 / Math.PI);

            // Convert viewBox 0 0 1000 6000 into percentages
            const xPct = (pt.x / 1000) * 100;
            const yPct = (pt.y / 6000) * 100;

            setVehiclePos({ xPct, yPct, angle });
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial sync

    return () => window.removeEventListener('scroll', handleScroll);
  }, [totalPathLength]);

  // Stroke Dashoffset for route drawing
  const strokeOffset = prefersReduced 
    ? 0 
    : Math.max(0, totalPathLength - scrollProgress * totalPathLength);

  // Active Stage Detection
  const activeStage = useMemo(() => {
    let closest = JOURNEY_STAGES[0];
    let minDiff = 999;
    for (const stage of JOURNEY_STAGES) {
      const diff = Math.abs(stage.targetProgress - scrollProgress);
      if (diff < minDiff) {
        minDiff = diff;
        closest = stage;
      }
    }
    return closest;
  }, [scrollProgress]);

  // Vehicle Transport Mode Calculation:
  // Phase 1: Package (0.00 - 0.22)
  // Phase 2: Inspection Shield (0.22 - 0.44)
  // Phase 3: Airplane (0.44 - 0.75)
  // Phase 4: Delivery Truck (0.75 - 0.95)
  // Phase 5: Store (0.95 - 1.00)
  const isPackagePhase = scrollProgress < 0.20;
  const isInspectionPhase = scrollProgress >= 0.20 && scrollProgress < 0.44;
  const isFlightPhase = scrollProgress >= 0.44 && scrollProgress <= 0.77;
  const isCityPhase = scrollProgress > 0.74 && scrollProgress < 0.95;
  const isFinalMerchantPhase = scrollProgress >= 0.95;

  // Transport Morphing over small scroll window between Air Freight and Delivery Truck (0.71 - 0.77)
  const morphProgress = Math.min(1, Math.max(0, (scrollProgress - 0.71) / (0.77 - 0.71)));
  const planeScale = 1 - morphProgress * 0.35;
  const planeOpacity = 1 - morphProgress;
  const truckScale = 0.65 + morphProgress * 0.35;
  const truckOpacity = morphProgress;

  // Scroll-driven subtle zoom: 1.00 -> 1.035 -> 1.01
  const bgScale = 1 + Math.sin(scrollProgress * Math.PI) * 0.035;

  return (
    <div 
      className="absolute inset-0 pointer-events-none overflow-hidden z-0" 
      aria-hidden="true"
      style={{ backgroundColor: '#F4F4EF' }}
    >
      {/* =========================================================================
          LAYER 1: AMBIENT CONTRAST GRADIENTS (Warm Light Base with Subtle Depth)
          ========================================================================= */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-out will-change-transform"
        style={{
          transform: prefersReduced ? 'none' : `scale(${bgScale})`,
          transformOrigin: '50% 50%'
        }}
      >
        {/* Deep Neutral Ambient Tone (Section 13: rgba(15,23,42,.035-.06)) */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 20%, rgba(15, 23, 42, 0.042) 0%, transparent 65%), radial-gradient(ellipse at 50% 80%, rgba(15, 23, 42, 0.038) 0%, transparent 70%)'
          }}
        />

        {/* Origin China Hub Light Orb (Ambient Teal 0.08 - 0.11) */}
        <div 
          className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full blur-[130px] transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, rgba(15, 118, 110, 0.09) 0%, rgba(15, 118, 110, 0.03) 60%, transparent 100%)`
          }}
        />

        {/* Mid-Air Flight Corridor Glow */}
        <div 
          className="absolute top-[45%] -left-32 w-[650px] h-[650px] rounded-full blur-[140px] transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, ${isFlightPhase ? 'rgba(14, 116, 144, 0.10)' : 'rgba(15, 118, 110, 0.08)'} 0%, rgba(200, 155, 60, 0.03) 60%, transparent 100%)`
          }}
        />

        {/* Riyadh Destination Ambient Glow */}
        <div 
          className="absolute top-[75%] -right-32 w-[700px] h-[700px] rounded-full blur-[150px] transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, rgba(15, 118, 110, 0.085) 0%, rgba(200, 155, 60, 0.05) 60%, transparent 100%)`
          }}
        />
      </div>

      {/* =========================================================================
          LAYER 2: GEOMETRIC & CITY ENVIRONMENT FORMS (Parallax Drift)
          ========================================================================= */}
      <div 
        className="absolute inset-0 will-change-transform opacity-[0.32]"
        style={{
          transform: prefersReduced ? 'none' : `translate3d(0, ${-scrollProgress * 45}px, 0)`
        }}
      >
        {/* Warehouse Modular Grid Pattern (Top half) */}
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="nomu-story-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path 
                d="M 80 0 L 0 0 0 80" 
                fill="none" 
                stroke="rgba(15, 118, 110, 0.04)" 
                strokeWidth="1" 
              />
              <circle cx="80" cy="80" r="1.5" fill="rgba(15, 118, 110, 0.08)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#nomu-story-grid)" />
        </svg>

        {/* Flight Lane Coordinates (Middle Stage) */}
        <div className="absolute top-[50%] left-[8%] md:left-[12%] text-[10px] sm:text-xs font-mono tracking-widest text-accent/25 select-none rotate-90 origin-left">
          FLIGHT CORRIDOR • PKX ➔ RUH • FL380
        </div>

        {/* Faint Abstract Riyadh City Geometry (Roads, Blocks, Buildings outline in lower stage) */}
        <svg 
          className="absolute bottom-[2%] left-0 right-0 w-full h-[500px] sm:h-[700px] opacity-35 pointer-events-none" 
          viewBox="0 0 1000 800" 
          fill="none"
        >
          {/* Abstract City Grid Roads */}
          <line x1="0" y1="200" x2="1000" y2="200" stroke="rgba(15,118,110,0.06)" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="0" y1="400" x2="1000" y2="400" stroke="rgba(15,118,110,0.06)" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="0" y1="600" x2="1000" y2="600" stroke="rgba(15,118,110,0.06)" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="250" y1="0" x2="250" y2="800" stroke="rgba(15,118,110,0.05)" strokeWidth="1.5" />
          <line x1="500" y1="0" x2="500" y2="800" stroke="rgba(15,118,110,0.05)" strokeWidth="1.5" />
          <line x1="750" y1="0" x2="750" y2="800" stroke="rgba(15,118,110,0.05)" strokeWidth="1.5" />

          {/* Abstract City Blocks & Warehouse Outlines */}
          <rect x="280" y="230" width="180" height="130" rx="16" stroke="rgba(15,118,110,0.08)" strokeWidth="1.5" />
          <rect x="540" y="250" width="170" height="110" rx="16" stroke="rgba(200,155,60,0.08)" strokeWidth="1.5" />
          <rect x="310" y="440" width="150" height="120" rx="16" stroke="rgba(15,118,110,0.08)" strokeWidth="1.5" />
          <rect x="530" y="430" width="190" height="130" rx="16" stroke="rgba(15,118,110,0.08)" strokeWidth="1.5" />
        </svg>
      </div>

      {/* =========================================================================
          LAYER 3: THE NOMU TAJER JOURNEY PATH (Curved SVG + Real Vehicles + Nodes)
          ========================================================================= */}
      <div 
        className="absolute inset-0 will-change-transform"
        style={{
          transform: prefersReduced ? 'none' : `translate3d(0, ${-scrollProgress * 25}px, 0)`
        }}
      >
        {/* The Continuous Curved SVG Route */}
        <svg 
          className="absolute inset-0 w-full h-full" 
          preserveAspectRatio="none" 
          viewBox="0 0 1000 6000"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="journey-route-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F766E" stopOpacity="0.14" />
              <stop offset="35%" stopColor="#0D9488" stopOpacity="0.18" />
              <stop offset="60%" stopColor="#0E7490" stopOpacity="0.22" />
              <stop offset="85%" stopColor="#C89B3C" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.24" />
            </linearGradient>

            {/* Glowing filter for the route */}
            <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Guide Line (subtle dashed, routed along outer edge) */}
          <path 
            d="M 500 120 
               C 320 450, 160 850, 120 1300 
               C 80 1700, 80 2150, 120 2550 
               C 160 2900, 780 3100, 820 3500 
               C 840 3950, 720 4350, 680 4700 
               C 640 5050, 420 5350, 480 5600 
               C 490 5750, 500 5850, 500 5950" 
            stroke="rgba(15, 118, 110, 0.07)" 
            strokeWidth="1.5" 
            strokeDasharray="5 7"
          />

          {/* Active Animated Route Path (Drawn by Scroll Progress, along outer edge) */}
          <path 
            ref={pathRef}
            d="M 500 120 
               C 320 450, 160 850, 120 1300 
               C 80 1700, 80 2150, 120 2550 
               C 160 2900, 780 3100, 820 3500 
               C 840 3950, 720 4350, 680 4700 
               C 640 5050, 420 5350, 480 5600 
               C 490 5750, 500 5850, 500 5950" 
            stroke="url(#journey-route-grad)" 
            strokeWidth="2.5" 
            strokeLinecap="round"
            filter="url(#route-glow)"
            style={{
              strokeDasharray: totalPathLength,
              strokeDashoffset: strokeOffset,
              transition: 'stroke-dashoffset 0.08s linear'
            }}
          />
        </svg>

        {/* Note: Foreground center milestone circle icons removed to prevent visual collision with headings */}

        {/* =========================================================================
            ACTIVE TRANSPORT OBJECT (ATTACHED DIRECTLY TO THE SVG PATH)
            Follows getPointAtLength() with calculated orientation angle
            Mobile size: 24–30px (w-7 h-7 / 28px). Opacity: 0.65–0.90
            ========================================================================= */}
        {!prefersReduced && (
          <div 
            className="absolute transition-transform duration-75 will-change-transform pointer-events-none opacity-85 sm:opacity-90"
            style={{
              left: `${vehiclePos.xPct}%`,
              top: `${vehiclePos.yPct}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: 30,
            }}
          >
            {/* Stage 1: Package / Source Marker (28px mobile, 32px sm) */}
            {isPackagePhase && (
              <div 
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-md shadow-accent/30 border-2 border-white transition-transform duration-200"
                style={{ transform: `rotate(${vehiclePos.angle * 0.15}deg)` }}
              >
                <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            )}

            {/* Stage 2: Inspection Shield-Check Marker (28px mobile, 32px sm) */}
            {isInspectionPhase && (
              <div 
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-teal-700 text-white flex items-center justify-center shadow-md shadow-teal-700/30 border-2 border-white transition-transform duration-300"
                style={{ transform: 'scale(1.05)' }}
              >
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            )}

            {/* Stage 3: Air Freight (AIRPLANE with Trailing Light, 28px mobile, 32px sm) */}
            {isFlightPhase && (
              <div 
                className="relative flex items-center justify-center transition-all duration-150"
                style={{
                  transform: `rotate(${vehiclePos.angle}deg) scale(${planeScale})`,
                  opacity: planeOpacity,
                }}
              >
                {/* Airplane Trailing Light Plume */}
                <div 
                  className="absolute right-full top-1/2 -translate-y-1/2 w-10 sm:w-14 h-2.5 bg-gradient-to-l from-cyan-400/40 via-teal-400/20 to-transparent blur-[1.5px] rounded-full pointer-events-none"
                />

                {/* Sleek Line Airplane Vector Icon */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-cyan-800 text-white flex items-center justify-center shadow-lg shadow-cyan-900/25 border-2 border-white/95">
                  <svg 
                    className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current" 
                    viewBox="0 0 24 24"
                    style={{ transform: 'rotate(45deg)' }}
                  >
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                </div>
              </div>
            )}

            {/* Stage 4: Local Delivery Truck / Van (28px mobile, 32px sm) */}
            {isCityPhase && (
              <div 
                className="relative flex items-center justify-center transition-all duration-150"
                style={{
                  transform: `rotate(${vehiclePos.angle * 0.4}deg) scale(${truckScale})`,
                  opacity: truckOpacity,
                }}
              >
                {/* Truck Trailing Dust Light */}
                <div 
                  className="absolute right-full top-1/2 -translate-y-1/2 w-7 sm:w-10 h-2 bg-gradient-to-l from-emerald-500/35 to-transparent blur-[1px] rounded-full"
                />

                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-md shadow-accent/25 border-2 border-white">
                  <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>
            )}

            {/* Stage 5: Merchant Storefront (Final State: وصلت تجارتك, 28px mobile, 32px sm) */}
            {isFinalMerchantPhase && (
              <div className="relative flex flex-col items-center justify-center animate-fade-in">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gold text-white flex items-center justify-center shadow-lg shadow-gold/30 border-2 border-white">
                  <Store className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                {/* Subtle Final Badge */}
                <div className="mt-1.5 bg-accent text-white px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold shadow-md flex items-center gap-1 whitespace-nowrap">
                  <CheckCircle2 className="w-2.5 h-2.5 text-gold" />
                  وصلت تجارتك
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* =========================================================================
          LAYER 4: CONTEXTUAL PARTICLES & AMBIENT DRIFT (Faster Parallax)
          ========================================================================= */}
      <div 
        className="absolute inset-0 will-change-transform opacity-70"
        style={{
          transform: prefersReduced ? 'none' : `translate3d(0, ${-scrollProgress * 65}px, 0)`
        }}
      >
        <div className="absolute top-[12%] left-[22%] w-2 h-2 rounded-full bg-accent/25 blur-[1px]" />
        <div className="absolute top-[28%] right-[20%] w-1.5 h-1.5 rounded-full bg-gold/30 blur-[1px]" />
        <div className="absolute top-[48%] left-[18%] w-2.5 h-2.5 rounded-full bg-cyan-600/25 blur-[1px]" />
        <div className="absolute top-[65%] right-[24%] w-2 h-2 rounded-full bg-accent/25 blur-[1px]" />
        <div className="absolute top-[82%] left-[26%] w-1.5 h-1.5 rounded-full bg-gold/30 blur-[1px]" />
      </div>
    </div>
  );
}
