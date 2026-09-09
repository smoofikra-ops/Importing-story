import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';

export interface CircularCardRailProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  direction?: 'left' | 'right';
  speed?: number; // Speed in pixels per second! (e.g. 18-24 px/sec)
  slowOnHover?: boolean;
  className?: string;
  gap?: number; // Gap in pixels
  itemKey?: (item: T, index: number) => string | number;
}

/**
 * CircularCardRail
 * Implements a true endless, gapless, circular conveyor belt.
 *
 * Sequence: ... 4 -> 5 -> 1 -> 2 -> 3 -> 4 -> 5 -> 1 -> 2 ... FOREVER.
 * No beginning, no ending, no restart, no rewind, no waiting period, no empty track.
 * Powered by requestAnimationFrame and mathematical modulo offset recycling.
 */
export default function CircularCardRail<T>({
  items,
  renderItem,
  direction = 'left',
  speed = 20, // default 20 px/sec
  slowOnHover = true,
  className = '',
  gap = 16,
  itemKey,
}: CircularCardRailProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardMeasureRef = useRef<HTMLDivElement>(null);

  const [measuredCardWidth, setMeasuredCardWidth] = useState<number>(0);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  // Animation state stored in refs to avoid React re-renders in 60-120fps loop
  const offsetRef = useRef<number>(0);
  const currentSpeedRef = useRef<number>(speed);
  const targetSpeedRef = useRef<number>(speed);
  const isHoveredRef = useRef<boolean>(false);
  const lastTimeRef = useRef<number | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Ensure enough repetitions so cards span far beyond any viewport
  // Typically 6 repetitions of the item list guarantees plenty of buffer on both ends
  const repetitions = useMemo(() => {
    if (!items || items.length === 0) return 1;
    if (items.length <= 3) return 8;
    if (items.length <= 6) return 6;
    return 5;
  }, [items]);

  // Measure card width & container width accurately
  useEffect(() => {
    const updateDimensions = () => {
      if (cardMeasureRef.current) {
        const width = cardMeasureRef.current.offsetWidth;
        if (width > 0) setMeasuredCardWidth(width);
      }
      if (containerRef.current) {
        const cWidth = containerRef.current.offsetWidth;
        if (cWidth > 0) setContainerWidth(cWidth);
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    if (containerRef.current) resizeObserver.observe(containerRef.current);
    if (cardMeasureRef.current) resizeObserver.observe(cardMeasureRef.current);
    window.addEventListener('resize', updateDimensions);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, [items]);

  // Calculate width of one single set of items
  const singleSetWidth = useMemo(() => {
    if (measuredCardWidth <= 0 || !items || items.length === 0) return 0;
    return items.length * (measuredCardWidth + gap);
  }, [measuredCardWidth, items, gap]);

  // Flatten repeated items
  const repeatedItems = useMemo(() => {
    const list: { item: T; originalIndex: number; uniqueKey: string; itemIndex: number }[] = [];
    let counter = 0;
    for (let r = 0; r < repetitions; r++) {
      items.forEach((item, idx) => {
        const key = itemKey ? itemKey(item, idx) : idx;
        list.push({
          item,
          originalIndex: idx,
          uniqueKey: `circ-${r}-${key}-${counter}`,
          itemIndex: counter,
        });
        counter++;
      });
    }
    return list;
  }, [items, repetitions, itemKey]);

  // Initialize offset so the rail has ample cards on both sides and centers the active card
  useEffect(() => {
    if (singleSetWidth > 0) {
      const initialShift = containerWidth > 0 && measuredCardWidth > 0
        ? (containerWidth - measuredCardWidth) / 2
        : 0;
      offsetRef.current = -2 * singleSetWidth + initialShift;
      if (railRef.current) {
        railRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
    }
  }, [singleSetWidth, containerWidth, measuredCardWidth]);

  // Target speed update when prop changes or hover changes
  useEffect(() => {
    targetSpeedRef.current = isHoveredRef.current && slowOnHover ? speed * 0.25 : speed;
  }, [speed, slowOnHover]);

  const handleMouseEnter = useCallback(() => {
    isHoveredRef.current = true;
    if (slowOnHover) {
      targetSpeedRef.current = speed * 0.25; // Gentle slowdown, not sudden stop
    }
  }, [slowOnHover, speed]);

  const handleMouseLeave = useCallback(() => {
    isHoveredRef.current = false;
    targetSpeedRef.current = speed;
  }, [speed]);

  // requestAnimationFrame Continuous Conveyor Loop
  useEffect(() => {
    if (singleSetWidth <= 0 || !items || items.length === 0) return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      // Keep static display if reduced motion requested
      return;
    }

    const step = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(0.1, (now - lastTimeRef.current) / 1000); // delta in seconds
      lastTimeRef.current = now;

      // Smoothly interpolate current speed towards target speed
      currentSpeedRef.current += (targetSpeedRef.current - currentSpeedRef.current) * Math.min(1, dt * 5);

      const movePx = currentSpeedRef.current * dt;
      const initialShift = containerWidth > 0 && measuredCardWidth > 0 
        ? (containerWidth - measuredCardWidth) / 2 
        : 0;

      if (direction === 'left') {
        // Moving leftwards
        offsetRef.current -= movePx;

        // When offset goes beyond 3 full sets, wrap back by 1 full set
        // Adding singleSetWidth causes zero visual jump because the sets are identical!
        if (offsetRef.current <= -3 * singleSetWidth + initialShift) {
          offsetRef.current += singleSetWidth;
        }
      } else {
        // Moving rightwards
        offsetRef.current += movePx;

        // When offset approaches the left edge, wrap back by 1 full set
        if (offsetRef.current >= -1 * singleSetWidth + initialShift) {
          offsetRef.current -= singleSetWidth;
        }
      }

      if (railRef.current) {
        railRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;

        // Mobile & Desktop depth scaling based on viewport center:
        // Cards near center: scale(1), opacity(1)
        // Cards near edges: scale(0.975), opacity(0.85)
        if (containerWidth > 0 && measuredCardWidth > 0) {
          const containerCenter = containerWidth / 2;
          const cardTotalWidth = measuredCardWidth + gap;
          const children = railRef.current.children;
          const numChildren = children.length;

          for (let i = 0; i < numChildren; i++) {
            const child = children[i] as HTMLElement;
            // Center of card relative to container
            const cardCenter = offsetRef.current + i * cardTotalWidth + measuredCardWidth / 2;
            const distFromCenter = Math.abs(cardCenter - containerCenter);
            const normDist = Math.min(1, distFromCenter / (containerWidth / 2));

            // Apply subtle scale & opacity
            const scale = 1 - normDist * 0.025;
            const opacity = 1 - normDist * 0.15;

            // Direct style mutation for performance without DOM reflow
            child.style.transform = `scale(${scale})`;
            child.style.opacity = `${opacity}`;
          }
        }
      }

      animationFrameId.current = requestAnimationFrame(step);
    };

    animationFrameId.current = requestAnimationFrame(step);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      lastTimeRef.current = null;
    };
  }, [singleSetWidth, direction, gap, items, containerWidth, measuredCardWidth]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      dir="ltr" // Use LTR for uniform mathematical translate3d coordinates
    >
      {/* Soft edge gradient masks */}
      <div className="absolute inset-y-0 left-0 w-4 sm:w-16 md:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-4 sm:w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Hidden card to measure actual rendered card width */}
      <div className="absolute top-0 left-0 -z-50 opacity-0 pointer-events-none" aria-hidden="true">
        <div ref={cardMeasureRef}>
          {items.length > 0 && renderItem(items[0], 0)}
        </div>
      </div>

      {/* The moving rail */}
      <div
        ref={railRef}
        className="flex will-change-transform"
        style={{
          gap: `${gap}px`,
          width: 'max-content',
        }}
      >
        {repeatedItems.map((entry) => (
          <div
            key={entry.uniqueKey}
            className="shrink-0 transition-transform duration-75 will-change-transform"
            style={{
              transformOrigin: 'center center',
            }}
          >
            {renderItem(entry.item, entry.originalIndex)}
          </div>
        ))}
      </div>
    </div>
  );
}
