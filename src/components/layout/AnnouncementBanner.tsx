import React from 'react';
import { motion } from 'framer-motion';

export default function AnnouncementBanner() {
  return (
    <div className="sticky top-0 z-[60] w-full bg-gradient-to-r from-accent via-gold to-accent bg-[length:200%_auto] text-white py-2 overflow-hidden shadow-lg border-b border-white/10" style={{ animation: 'gradient 3s linear infinite' }}>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}} />
      <div className="whitespace-nowrap flex animate-marquee-slow">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="mx-8 font-medium tracking-wide">
            🌟 مرحباً بكم في موقعنا الجديد 🌟 اكتشفوا أحدث خدماتنا المتكاملة 🌟 Welcome to our new website 🌟 Discover our latest integrated services 🌟
          </span>
        ))}
      </div>
    </div>
  );
}
