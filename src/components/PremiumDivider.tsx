import React from 'react';

export default function PremiumDivider() {
  return (
    <div className="w-full flex justify-center py-4 relative z-20 pointer-events-none">
      <div className="w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-accent/50 to-transparent blur-sm"></div>
    </div>
  );
}
