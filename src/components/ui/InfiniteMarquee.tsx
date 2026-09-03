import React from 'react';
import CircularCardRail from './CircularCardRail';

interface InfiniteMarqueeProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  direction?: 'left' | 'right' | 'rtl' | 'ltr';
  speed?: number; // pixels/sec or speed factor
  pauseOnHover?: boolean;
  className?: string;
  trackClassName?: string;
  gap?: string;
  itemKey?: (item: T, index: number) => string | number;
}

export default function InfiniteMarquee<T>({
  items,
  renderItem,
  direction = 'left',
  speed = 22,
  pauseOnHover = true,
  className = '',
  gap = 'gap-3',
  itemKey,
}: InfiniteMarqueeProps<T>) {
  // Normalize direction
  const railDirection: 'left' | 'right' =
    direction === 'right' || direction === 'ltr' ? 'right' : 'left';

  // Extract pixel gap if class like gap-3 (12px), gap-4 (16px), gap-5 (20px), gap-6 (24px)
  let gapPx = 16;
  if (gap.includes('gap-2')) gapPx = 8;
  else if (gap.includes('gap-3')) gapPx = 12;
  else if (gap.includes('gap-4')) gapPx = 16;
  else if (gap.includes('gap-5')) gapPx = 20;
  else if (gap.includes('gap-6')) gapPx = 24;

  // Support lively, brisk speed (e.g. 28 - 48 px/sec)
  const normalizedSpeed = Math.min(65, Math.max(16, speed));

  return (
    <CircularCardRail
      items={items}
      renderItem={renderItem}
      direction={railDirection}
      speed={normalizedSpeed}
      slowOnHover={pauseOnHover}
      gap={gapPx}
      className={className}
      itemKey={itemKey}
    />
  );
}

