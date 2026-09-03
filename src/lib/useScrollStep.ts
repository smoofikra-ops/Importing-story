import { useState, useEffect, useRef, RefObject } from 'react';

interface ScrollStepOptions {
  stepsCount: number;
  thresholdOffset?: number; // offset in px or %
  onStepChange?: (step: number, direction: 'forward' | 'backward') => void;
}

interface ScrollStepResult {
  currentStep: number;
  progress: number; // 0 to 1
  isAtEnd: boolean;
  isStickyActive: boolean;
}

/**
 * useScrollStep
 * Reusable scroll step engine that divides a scrollable section into discrete visual steps.
 * Reacts directly to normalized section scroll progress:
 * - Scroll down: advances steps
 * - Scroll up: reverses steps
 * - Quick scroll: lands on target step immediately without queuing
 */
export function useScrollStep(
  containerRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
  options: ScrollStepOptions
): ScrollStepResult {
  const { stepsCount, onStepChange } = options;
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isAtEnd, setIsAtEnd] = useState<boolean>(false);
  const [isStickyActive, setIsStickyActive] = useState<boolean>(false);

  const prevStepRef = useRef<number>(0);

  useEffect(() => {
    let ticking = false;

    const measure = () => {
      const container = containerRef.current;
      const stage = stageRef.current;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const stageHeight = stage ? stage.getBoundingClientRect().height : window.innerHeight * 0.7;
      
      const stickyTop = window.innerHeight * 0.08;
      const scrollableDistance = containerRect.height - stageHeight;

      if (scrollableDistance <= 0) {
        setProgress(0);
        setCurrentStep(0);
        return;
      }

      const scrolled = stickyTop - containerRect.top;
      const rawProgress = scrolled / scrollableDistance;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));

      setProgress(clampedProgress);

      const active = clampedProgress > 0.02 && clampedProgress < 0.98;
      setIsStickyActive(active);
      setIsAtEnd(clampedProgress >= 0.95);

      // Map progress to steps: 0 to stepsCount - 1
      const calculatedStep = Math.min(
        stepsCount - 1,
        Math.max(0, Math.floor(clampedProgress * stepsCount))
      );

      if (calculatedStep !== prevStepRef.current) {
        const direction = calculatedStep > prevStepRef.current ? 'forward' : 'backward';
        prevStepRef.current = calculatedStep;
        setCurrentStep(calculatedStep);
        if (onStepChange) {
          onStepChange(calculatedStep, direction);
        }
      } else {
        setCurrentStep(calculatedStep);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          measure();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    measure();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [containerRef, stageRef, stepsCount, onStepChange]);

  return {
    currentStep,
    progress,
    isAtEnd,
    isStickyActive
  };
}
