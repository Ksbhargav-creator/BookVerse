// ============================================================
// BookVerse — FeatureCard Component
// Showcases a platform feature with icon, title, description.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  PenLine,
  Sparkles,
  BarChart3,
  ListChecks,
  Users,
} from 'lucide-react';
import { staggerChild } from '../../utils/animations';
import { getFeatureColorClasses } from '../../utils/helpers';
import type { Feature } from '../../types';

// Icon registry — maps string icon names to Lucide components
const ICON_MAP = {
  BookOpen,
  PenLine,
  Sparkles,
  BarChart3,
  ListChecks,
  Users,
} as const;

type IconName = keyof typeof ICON_MAP;

interface FeatureCardProps {
  feature: Feature;
}

export const FeatureCard: FC<FeatureCardProps> = ({ feature }) => {
  const { icon, title, description, color } = feature;
  const IconComponent = ICON_MAP[icon as IconName] ?? BookOpen;
  const { bg, icon: iconColor, border } = getFeatureColorClasses(color);

  return (
    <motion.article
      variants={staggerChild}
      className="
        group relative flex flex-col p-6 rounded-2xl
        bg-white border border-[#e8e3db]
        shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]
        hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.10)]
        hover:-translate-y-1
        transition-all duration-250 ease-out
        cursor-default
      "
      aria-label={`Feature: ${title}`}
    >
      {/* Icon container */}
      <div
        className={`
          w-12 h-12 rounded-xl ${bg} border ${border}
          flex items-center justify-center mb-4 flex-shrink-0
          group-hover:scale-110 transition-transform duration-200
        `}
        aria-hidden="true"
      >
        <IconComponent className={`w-6 h-6 ${iconColor}`} strokeWidth={1.75} />
      </div>

      {/* Text content */}
      <div className="space-y-2">
        <h3 className="text-base font-semibold text-[#222831] leading-tight">
          {title}
        </h3>
        <p className="text-sm text-[#5a6475] leading-relaxed">
          {description}
        </p>
      </div>

      {/* Subtle hover accent line */}
      <div
        className={`
          absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
          ${bg.replace('bg-', 'bg-').replace('-50', '-300')}
        `}
        aria-hidden="true"
      />
    </motion.article>
  );
};
