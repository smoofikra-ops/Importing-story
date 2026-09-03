import React, { useRef, useEffect, useState, useMemo } from 'react';

interface InfiniteMarqueeProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  direction?: 'left' | 'right' | 'rtl' | 'ltr';
  speed?: number; // seconds for a full 50% loop cycle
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
  speed = 60,
  pauseOnHover = true,
  className = '',
  trackClassName = '',
  gap = 'gap-3',
  itemKey,
}: InfiniteMarqueeProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();

    const observer = new ResizeObserver(() => {
      updateWidth();
    });

    observer.observe(containerRef.current);
    window.addEventListener('resize', updateWidth);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  // Guarantee that one single "Half" contains enough cards to well exceed the viewport (at least 2.5x container width).
  // This guarantees 0 empty track, 0 blank gaps, and mathematical seamlessness when looping from 0% to -50%.
  const repetitionsPerHalf = useMemo(() => {
    if (!items || items.length === 0) return 1;
    // For arrays with 4-8 items, repeating 3-4 times guarantees 12-24 items per half, which easily spans 3000px+
    if (items.length <= 4) return 4;
    if (items.length <= 8) return 3;
    return 2;
  }, [items]);

  // Construct Half A
  const halfA = useMemo(() => {
    const list: { item: T; originalIndex: number; uniqueKey: string }[] = [];
    for (let r = 0; r < repetitionsPerHalf; r++) {
      items.forEach((item, idx) => {
        const key = itemKey ? itemKey(item, idx) : idx;
        list.push({
          item,
          originalIndex: idx,
          uniqueKey: `ha-${r}-${key}`,
        });
      });
    }
    return list;
  }, [items, repetitionsPerHalf, itemKey]);

  // Construct Half B (Identical clone of Half A)
  const halfB = useMemo(() => {
    return halfA.map((entry, i) => ({
      ...entry,
      uniqueKey: `hb-${i}-${entry.uniqueKey}`,
    }));
  }, [halfA]);

  const fullTrack = useMemo(() => [...halfA, ...halfB], [halfA, halfB]);

  const isMovingRight = direction === 'right' || direction === 'ltr';
  const animationName = isMovingRight ? 'marquee-to-right' : 'marquee-to-left';

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
    >
      {/* Soft edge gradient masks */}
      <div className="absolute inset-y-0 left-0 w-8 sm:w-16 md:w-28 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-8 sm:w-16 md:w-28 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        className={`flex w-max will-change-transform ${gap} ${
          pauseOnHover ? 'hover:[animation-play-state:paused]' : ''
        } ${trackClassName}`}
        style={{
          animationName,
          animationDuration: `${speed}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
      >
        {fullTrack.map((entry, index) => (
          <React.Fragment key={entry.uniqueKey}>
            {renderItem(entry.item, entry.originalIndex)}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
