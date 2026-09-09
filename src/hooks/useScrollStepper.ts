import { useState, useEffect, useRef, RefObject } from 'react';

interface UseScrollStepperOptions {
  steps: number;
  ref: RefObject<HTMLElement | null>;
}

interface UseScrollStepperResult {
  index: number;
  isPinned: boolean;
  isReducedMotion: boolean;
  setIndex: (index: number) => void;
}

/**
 * useScrollStepper
 * Gesture capture scroll stepper hook.
 *
 * Rules:
 * - Section root: position relative, height = (steps + 1) * 100svh
 * - Sticky child: sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden
 * - Gesture capture while pinned: intercepts wheel (passive: false), touch (40px travel), keyboard
 * - Locks further gestures for 650ms after each step
 * - Tracks inertia burst with 120ms idle timer
 * - Releases forward at last step (index === steps - 1) and backward at index 0 without preventDefault
 * - Handles ArrowDown, ArrowUp, PageDown, PageUp while pinned
 * - Recomputes index on mount/resize/non-gesture scroll: clamp(round((scrollY - sectionTop) / viewportHeight), 0, steps - 1)
 * - Guards programmatic scrollTo from retriggering scroll sync
 * - Bypasses capture if prefers-reduced-motion is active
 */
export function useScrollStepper({ steps, ref }: UseScrollStepperOptions): UseScrollStepperResult {
  const [index, setIndex] = useState<number>(0);
  const [isPinned, setIsPinned] = useState<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  const indexRef = useRef<number>(0);
  indexRef.current = index;

  const isPinnedRef = useRef<boolean>(false);
  isPinnedRef.current = isPinned;

  const isLockedRef = useRef<boolean>(false);
  const isInertiaActiveRef = useRef<boolean>(false);
  const isProgrammaticScrollRef = useRef<boolean>(false);

  const lockTimerRef = useRef<NodeJS.Timeout | null>(null);
  const wheelIdleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const programmaticScrollTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  // Update pinning status and synchronize index from non-gesture scroll/resize/mount
  useEffect(() => {
    if (isReducedMotion) {
      setIsPinned(false);
      return;
    }

    const syncFromScroll = () => {
      const stickyEl = ref.current;
      if (!stickyEl) return;
      const sectionEl = stickyEl.parentElement || stickyEl;
      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;

      // Pinned when section top reaches viewport top (<= 1) and has not scrolled past bottom (>= viewportHeight - 1)
      const pinned = rect.top <= 1 && rect.bottom >= viewportHeight - 1;
      if (pinned !== isPinnedRef.current) {
        isPinnedRef.current = pinned;
        setIsPinned(pinned);
      }

      // Guard: skip derivation if scroll was caused by hook's own programmatic scrollTo
      if (isProgrammaticScrollRef.current) {
        return;
      }

      // If section is scrolled fully out of view above it, reset to 0
      if (rect.top >= 0) {
        if (indexRef.current !== 0) {
          indexRef.current = 0;
          setIndex(0);
        }
        return;
      }

      // Whenever the section is in view, recompute index based on current scroll position
      if (rect.bottom > 0) {
        const sectionTop = window.scrollY + rect.top;
        const scrollY = window.scrollY;
        const relativeOffset = scrollY - sectionTop;

        const computedIndex = Math.min(
          steps - 1,
          Math.max(0, Math.round(relativeOffset / viewportHeight))
        );

        if (computedIndex !== indexRef.current) {
          indexRef.current = computedIndex;
          setIndex(computedIndex);
        }
      }
    };

    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener('resize', syncFromScroll, { passive: true });
    // Immediate calculation on mount (for mid-page refresh or anchor navigation)
    syncFromScroll();

    return () => {
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('resize', syncFromScroll);
      if (programmaticScrollTimerRef.current) {
        clearTimeout(programmaticScrollTimerRef.current);
      }
    };
  }, [ref, steps, isReducedMotion]);

  // Handle step transition and window scroll synchronization
  const triggerStep = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= steps || nextIndex === indexRef.current) return;

    indexRef.current = nextIndex;
    setIndex(nextIndex);

    isLockedRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      isLockedRef.current = false;
    }, 650);

    const stickyEl = ref.current;
    if (stickyEl) {
      const sectionEl = stickyEl.parentElement || stickyEl;
      const rect = sectionEl.getBoundingClientRect();
      const sectionOffsetTop = window.scrollY + rect.top;
      const viewportHeight = window.innerHeight || 1;

      // Guard against re-triggering scroll sync from programmatic scroll
      isProgrammaticScrollRef.current = true;
      if (programmaticScrollTimerRef.current) {
        clearTimeout(programmaticScrollTimerRef.current);
      }

      window.scrollTo({
        top: sectionOffsetTop + nextIndex * viewportHeight,
        behavior: 'instant',
      });

      programmaticScrollTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 100);
    }
  };

  // Gesture capture: Wheel, Touch, Keyboard
  useEffect(() => {
    const target = ref.current;
    if (!target || isReducedMotion) return;

    // 1. Wheel Listener (with inertia suppression and release at boundaries)
    const onWheel = (e: WheelEvent) => {
      const stickyEl = ref.current;
      if (!stickyEl) return;
      const sectionEl = stickyEl.parentElement || stickyEl;
      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const isCurrentlyPinned = rect.top <= 1 && rect.bottom >= viewportHeight - 1;

      if (!isCurrentlyPinned) return;

      const deltaY = e.deltaY;
      if (Math.abs(deltaY) < 4) return;

      const isForward = deltaY > 0;
      const currentIndex = indexRef.current;

      // Release at boundaries: never trap user
      if (isForward && currentIndex >= steps - 1) {
        // At last step scrolling forward: allow native scroll!
        return;
      }
      if (!isForward && currentIndex <= 0) {
        // At first step scrolling backward: allow native scroll!
        return;
      }

      // Prevent native scroll to capture gesture
      e.preventDefault();

      // Manage 120ms idle timer for trackpad inertia
      if (wheelIdleTimerRef.current) clearTimeout(wheelIdleTimerRef.current);
      wheelIdleTimerRef.current = setTimeout(() => {
        isInertiaActiveRef.current = false;
      }, 120);

      // If locked or within active inertia burst, absorb event without stepping
      if (isLockedRef.current || isInertiaActiveRef.current) {
        return;
      }

      // Advance by exactly 1 step
      isInertiaActiveRef.current = true;
      triggerStep(isForward ? currentIndex + 1 : currentIndex - 1);
    };

    // 2. Touch Listeners (single finger, 40px minimum travel)
    let touchStartY = 0;
    let touchStartX = 0;
    let touchHandled = false;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
      touchHandled = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      const stickyEl = ref.current;
      if (!stickyEl || e.touches.length !== 1) return;
      const sectionEl = stickyEl.parentElement || stickyEl;
      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const isCurrentlyPinned = rect.top <= 1 && rect.bottom >= viewportHeight - 1;

      if (!isCurrentlyPinned) return;

      const currentY = e.touches[0].clientY;
      const currentX = e.touches[0].clientX;
      const deltaY = touchStartY - currentY; // Positive = swipe up = forward
      const deltaX = touchStartX - currentX;

      // Ignore horizontal swipes
      if (Math.abs(deltaX) > Math.abs(deltaY)) return;

      const isForward = deltaY > 0;
      const currentIndex = indexRef.current;

      // Release boundaries: do not preventDefault
      if ((isForward && currentIndex >= steps - 1) || (!isForward && currentIndex <= 0)) {
        return;
      }

      if (e.cancelable) {
        e.preventDefault();
      }

      if (touchHandled) return;

      // 40px minimum travel requirement
      if (Math.abs(deltaY) >= 40) {
        if (!isLockedRef.current) {
          touchHandled = true;
          triggerStep(isForward ? currentIndex + 1 : currentIndex - 1);
        }
      }
    };

    const onTouchEnd = () => {
      touchStartY = 0;
      touchStartX = 0;
      touchHandled = false;
    };

    // 3. Keyboard Listeners (ArrowDown, ArrowUp, PageDown, PageUp)
    const onKeyDown = (e: KeyboardEvent) => {
      const stickyEl = ref.current;
      if (!stickyEl) return;
      const sectionEl = stickyEl.parentElement || stickyEl;
      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const isCurrentlyPinned = rect.top <= 1 && rect.bottom >= viewportHeight - 1;

      if (!isCurrentlyPinned) return;

      const currentIndex = indexRef.current;
      let direction = 0;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        direction = 1;
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        direction = -1;
      } else {
        return;
      }

      // Release at boundaries
      if (direction === 1 && currentIndex >= steps - 1) return;
      if (direction === -1 && currentIndex <= 0) return;

      e.preventDefault();

      if (!isLockedRef.current) {
        triggerStep(currentIndex + direction);
      }
    };

    // Attach listeners
    target.addEventListener('wheel', onWheel, { passive: false });
    target.addEventListener('touchstart', onTouchStart, { passive: true });
    target.addEventListener('touchmove', onTouchMove, { passive: false });
    target.addEventListener('touchend', onTouchEnd, { passive: true });
    target.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      target.removeEventListener('wheel', onWheel);
      target.removeEventListener('touchstart', onTouchStart);
      target.removeEventListener('touchmove', onTouchMove);
      target.removeEventListener('touchend', onTouchEnd);
      target.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);

      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      if (wheelIdleTimerRef.current) clearTimeout(wheelIdleTimerRef.current);
      if (programmaticScrollTimerRef.current) clearTimeout(programmaticScrollTimerRef.current);
    };
  }, [ref, steps, isReducedMotion]);

  return {
    index,
    isPinned,
    isReducedMotion,
    setIndex: triggerStep,
  };
}
