// ============================================================
// BookVerse — Utility Helpers
// ============================================================

/**
 * Formats a large number to a human-readable string.
 * e.g., 2500000 → "2.5M", 850000 → "850K"
 */
export function formatNumber(n: number): string {
  if (n >= 1_000_000) {
    return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  if (n >= 1_000) {
    return `${(n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1)}K`;
  }
  return n.toString();
}

/**
 * Clamps a value between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generates an array of star values for a rating.
 * Returns an array of: 'full' | 'half' | 'empty'
 */
export function getStarRating(
  rating: number,
  maxStars = 5,
): Array<'full' | 'half' | 'empty'> {
  return Array.from({ length: maxStars }, (_, i) => {
    const pos = i + 1;
    if (rating >= pos) return 'full';
    if (rating >= pos - 0.5) return 'half';
    return 'empty';
  });
}

/**
 * Truncates text to a given character count, appending "…"
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

/**
 * Smoothly scrolls to an element matching the provided selector.
 */
export function scrollToSection(selector: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Returns a Tailwind color class pair for a given color name.
 */
export function getFeatureColorClasses(color: string): {
  bg: string;
  icon: string;
  border: string;
} {
  const map: Record<string, { bg: string; icon: string; border: string }> = {
    emerald: {
      bg: 'bg-emerald-50',
      icon: 'text-emerald-600',
      border: 'border-emerald-100',
    },
    amber: {
      bg: 'bg-amber-50',
      icon: 'text-amber-600',
      border: 'border-amber-100',
    },
    violet: {
      bg: 'bg-violet-50',
      icon: 'text-violet-600',
      border: 'border-violet-100',
    },
    sky: {
      bg: 'bg-sky-50',
      icon: 'text-sky-600',
      border: 'border-sky-100',
    },
    rose: {
      bg: 'bg-rose-50',
      icon: 'text-rose-600',
      border: 'border-rose-100',
    },
    teal: {
      bg: 'bg-teal-50',
      icon: 'text-teal-600',
      border: 'border-teal-100',
    },
  };

  return (
    map[color] ?? {
      bg: 'bg-gray-50',
      icon: 'text-gray-600',
      border: 'border-gray-100',
    }
  );
}
