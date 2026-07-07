// ============================================================
// BookVerse — StarRating Component
// Renders a visual star rating with half-star support.
// ============================================================

import type { FC } from 'react';
import { Star } from 'lucide-react';
import { getStarRating } from '../../utils/helpers';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
} as const;

const textSizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
} as const;

export const StarRating: FC<StarRatingProps> = ({
  rating,
  maxStars = 5,
  size = 'sm',
  showValue = true,
  className = '',
}) => {
  const stars = getStarRating(rating, maxStars);
  const iconSize = sizeClasses[size];

  return (
    <div
      className={`flex items-center gap-1 ${className}`}
      aria-label={`Rating: ${rating} out of ${maxStars} stars`}
      role="img"
    >
      <div className="flex items-center gap-0.5">
        {stars.map((type, index) => (
          <span key={index} className="relative inline-flex">
            {type === 'full' && (
              <Star
                className={`${iconSize} fill-amber-400 text-amber-400`}
                aria-hidden="true"
              />
            )}
            {type === 'half' && (
              <span className="relative inline-flex">
                {/* Background empty star */}
                <Star
                  className={`${iconSize} text-stone-200`}
                  aria-hidden="true"
                />
                {/* Foreground half-filled star clipped to left half */}
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: '50%' }}
                >
                  <Star
                    className={`${iconSize} fill-amber-400 text-amber-400`}
                    aria-hidden="true"
                  />
                </span>
              </span>
            )}
            {type === 'empty' && (
              <Star
                className={`${iconSize} text-stone-200`}
                aria-hidden="true"
              />
            )}
          </span>
        ))}
      </div>

      {showValue && (
        <span
          className={`font-semibold text-[#222831] ${textSizeClasses[size]}`}
          aria-hidden="true"
        >
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};
