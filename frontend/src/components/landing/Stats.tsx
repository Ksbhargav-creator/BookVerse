// ============================================================
// BookVerse — Stats Section
// Animated counters for books, readers, reviews, reading hours.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Library, Users, MessageSquare, Clock } from 'lucide-react';
import { STATS } from '../../app/constants';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import { formatNumber } from '../../utils/helpers';
import { staggerContainer, staggerChild, slideUp } from '../../utils/animations';

// Icon mapping for stats
const STAT_ICONS = {
  books: Library,
  readers: Users,
  reviews: MessageSquare,
  hours: Clock,
} as const;

// ── Single animated counter card ────────────────────────────

interface StatCardProps {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

const StatCard: FC<StatCardProps> = ({ id, label, value, suffix, prefix = '' }) => {
  const Icon = STAT_ICONS[id as keyof typeof STAT_ICONS] ?? Library;
  const { value: animatedValue, ref } = useAnimatedCounter({ target: value, duration: 2200 });

  return (
    <motion.div
      ref={ref}
      variants={staggerChild}
      className="
        relative flex flex-col items-center text-center
        p-8 rounded-2xl
        bg-white/60 backdrop-blur-sm
        border border-white/80
        shadow-[0_2px_16px_rgba(0,0,0,0.06)]
        hover:shadow-[0_8px_32px_rgba(0,0,0,0.10)]
        hover:-translate-y-1
        transition-all duration-300
      "
      aria-label={`${formatNumber(value)}${suffix} ${label}`}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-2xl bg-[#1F4D3A]/8 border border-[#1F4D3A]/12 flex items-center justify-center mb-4"
        aria-hidden="true"
      >
        <Icon className="w-6 h-6 text-[#1F4D3A]" strokeWidth={1.75} />
      </div>

      {/* Animated number */}
      <div className="flex items-baseline gap-0.5">
        {prefix && (
          <span className="text-2xl font-bold text-[#5a6475]">{prefix}</span>
        )}
        <span className="text-4xl sm:text-5xl font-extrabold text-[#222831] tabular-nums leading-none tracking-tight">
          {formatNumber(animatedValue)}
        </span>
        <span className="text-2xl font-bold text-[#1F4D3A]">{suffix}</span>
      </div>

      {/* Label */}
      <p className="mt-2 text-sm font-medium text-[#5a6475]">{label}</p>

      {/* Subtle bottom accent */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full bg-gradient-to-r from-[#1F4D3A] to-[#4da88e] opacity-40"
        aria-hidden="true"
      />
    </motion.div>
  );
};

// ── Stats Section ────────────────────────────────────────────

export const Stats: FC = () => {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      aria-labelledby="stats-heading"
    >
      {/* Rich gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(135deg,
              #1F4D3A 0%,
              #2d6b52 30%,
              #1F4D3A 60%,
              #143329 100%
            )
          `,
        }}
        aria-hidden="true"
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Decorative circles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-white/4 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5" />
      </div>

      <div className="container-custom relative z-10">
        {/* ── Header ── */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p
            variants={slideUp}
            className="text-xs font-semibold uppercase tracking-widest text-[#4da88e] mb-3"
          >
            By The Numbers
          </motion.p>
          <motion.h2
            id="stats-heading"
            variants={slideUp}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4"
          >
            A Community That Loves Reading
          </motion.h2>
          <motion.p
            variants={slideUp}
            className="text-white/60 text-base sm:text-lg leading-relaxed"
          >
            From personal reading logs to a thriving global community —
            BookVerse is growing every day.
          </motion.p>
        </motion.div>

        {/* ── Stats Grid ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {STATS.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </motion.div>

        {/* ── Quote ── */}
        <motion.div
          className="mt-16 text-center max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <blockquote className="font-serif italic text-xl text-white/80 leading-relaxed">
            "A reader lives a thousand lives before they die.
            The person who never reads lives only one."
          </blockquote>
          <cite className="mt-3 block text-sm text-white/50 not-italic">
            — George R.R. Martin
          </cite>
        </motion.div>
      </div>
    </section>
  );
};
