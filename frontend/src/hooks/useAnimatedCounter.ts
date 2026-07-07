// ============================================================
// BookVerse — useAnimatedCounter Hook
// Animates a number from 0 to `target` when visible.
// ============================================================

import { useState, useEffect, useRef } from 'react';

interface UseAnimatedCounterOptions {
  target: number;
  duration?: number;
  easing?: (t: number) => number;
}

/** Ease-out cubic easing function */
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export function useAnimatedCounter({
  target,
  duration = 2000,
  easing = easeOutCubic,
}: UseAnimatedCounterOptions): { value: number; ref: React.RefObject<HTMLDivElement | null> } {
  const [value, setValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Intersection observer to trigger animation on scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 },
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasStarted]);

  // Run animation when triggered
  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let rafId: number;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easing(progress);

      setValue(Math.round(easedProgress * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setValue(target); // ensure we land exactly on target
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted, target, duration, easing]);

  return { value, ref };
}
