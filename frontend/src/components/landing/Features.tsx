// ============================================================
// BookVerse — Features Section
// 6-card grid showcasing platform capabilities.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { FeatureCard } from '../features/FeatureCard';
import { FEATURES } from '../../app/constants';
import { staggerContainer, slideUp } from '../../utils/animations';

export const Features: FC = () => {
  return (
    <section
      id="features"
      className="section-padding relative overflow-hidden"
      aria-labelledby="features-heading"
      style={{ background: 'linear-gradient(180deg, #FAF8F4 0%, #f4f0e8 100%)' }}
    >
      {/* Decorative background pattern */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #1F4D3A 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* ── Section Header ── */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p
            variants={slideUp}
            className="text-xs font-semibold uppercase tracking-widest text-[#1F4D3A] mb-3"
          >
            Everything You Need
          </motion.p>
          <motion.h2
            id="features-heading"
            variants={slideUp}
            className="text-3xl sm:text-4xl font-extrabold text-[#222831] tracking-tight mb-4"
          >
            Built for the{' '}
            <span className="gradient-text">Serious Reader</span>
          </motion.h2>
          <motion.p
            variants={slideUp}
            className="text-[#5a6475] text-base sm:text-lg leading-relaxed"
          >
            Every feature is thoughtfully designed to deepen your relationship with books —
            from tracking a single chapter to visualizing a decade of reading.
          </motion.p>
        </motion.div>

        {/* ── Feature Cards Grid ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </motion.div>

        {/* ── Bottom CTA ── */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-[#5a6475] text-sm mb-4">
            Everything included. No paywalls. No premium tiers. Just reading.
          </p>
          <motion.button
            className="btn btn-primary btn-lg"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Create your free BookVerse account"
          >
            Start for Free — No Card Required
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
