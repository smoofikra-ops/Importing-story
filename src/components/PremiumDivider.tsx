import React from 'react';

export default function PremiumDivider() {
  return (
    <div className="w-full flex flex-col items-center justify-center py-6 sm:py-8 relative z-20 pointer-events-none overflow-hidden">
      {/* Soft Ambient Light Glow */}
      <div className="absolute w-72 sm:w-96 h-12 bg-accent/10 dark:bg-accent/15 blur-2xl rounded-full" />
      
      {/* Soft Light Band */}
      <div className="w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-accent/25 to-transparent relative">
        <div className="absolute inset-x-1/4 -top-[1px] h-[3px] bg-gradient-to-r from-transparent via-gold/40 to-transparent blur-[1px]" />
      </div>
    </div>
  );
}
