import React from 'react';

const BASE_ITEMS = [
  'شحن سريع',
  'سعر منافس',
  'من المورد إلى بابك',
  'تتبع مباشر',
  'خدمة تشغيل سريعة',
];

// Repeat sequence to fill the row width across large viewports
const ROW_ITEMS = [...BASE_ITEMS, ...BASE_ITEMS, ...BASE_ITEMS];

export default function AnnouncementBanner() {
  return (
    <div 
      className="sticky top-0 z-[60] w-full bg-gradient-to-r from-accent via-gold to-accent bg-[length:200%_auto] text-white py-2 overflow-hidden shadow-lg border-b border-white/10 select-none" 
      style={{ animation: 'gradient 3s linear infinite' }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}} />
      <div 
        className="animate-marquee-left"
        style={{ animationDuration: '30s' }}
      >
        {/* Render content list exactly twice inside flex row for a 100% seamless -50% loop */}
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex items-center shrink-0">
            {ROW_ITEMS.map((item, idx) => (
              <React.Fragment key={`${copyIndex}-${idx}`}>
                <span className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap">
                  {item}
                </span>
                <span className="mx-4 sm:mx-6 text-white/70 text-xs select-none">
                  •
                </span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
