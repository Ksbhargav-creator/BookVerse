// ============================================================
// BookVerse — useScrollY Hook
// Returns the current window scroll Y position, debounced.
// ============================================================

import { useState, useEffect } from 'react';

interface UseScrollYOptions {
  throttleMs?: number;
}

export function useScrollY({ throttleMs = 16 }: UseScrollYOptions = {}): number {
  const [scrollY, setScrollY] = useState<number>(0);

  useEffect(() => {
    let rafId: number | null = null;
    let lastTime = 0;

    const handleScroll = () => {
      const now = Date.now();
      if (now - lastTime < throttleMs) return;
      lastTime = now;

      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Set initial value
    setScrollY(window.scrollY);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [throttleMs]);

  return scrollY;
}
