// ============================================================
// BookVerse — Call To Action Section
// Large promotional banner with gradient background.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { BookMarked, ArrowRight, Check } from 'lucide-react';
import { staggerContainer, staggerChild, slideUp, scaleIn } from '../../utils/animations';

const BENEFITS = [
  'Free forever — no credit card',
  'Import from Goodreads instantly',
  'Join 850K+ active readers',
  'Cancel anytime, keep your data',
];

export const CTA: FC = () => {
  return (
    <section
      id="cta"
      className="section-padding relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Main gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 50%, rgba(31,77,58,0.12) 0%, transparent 60%),
            radial-gradient(ellipse at 70% 50%, rgba(232,163,23,0.08) 0%, transparent 60%),
            #FAF8F4
          `,
        }}
        aria-hidden="true"
      />

      {/* Decorative large ring */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="w-[700px] h-[700px] rounded-full border-2 border-[#1F4D3A]/6 absolute" />
        <div className="w-[900px] h-[900px] rounded-full border border-[#1F4D3A]/3 absolute" />
      </div>

      <div className="container-custom relative z-10">
        <div className="
          max-w-3xl mx-auto text-center
          bg-white rounded-3xl p-10 sm:p-14
          border border-[#e8e3db]
          shadow-[0_2px_40px_rgba(0,0,0,0.08)]
          relative overflow-hidden
        ">
          {/* Inner top-right glow */}
          <div
            className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#E8A317]/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-[#1F4D3A]/8 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="relative z-10"
          >
            {/* Icon */}
            <motion.div
              variants={scaleIn}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1F4D3A] mb-6 shadow-lg shadow-[#1F4D3A]/25"
              aria-hidden="true"
            >
              <BookMarked className="w-8 h-8 text-white" strokeWidth={1.5} />
            </motion.div>

            {/* Heading */}
            <motion.h2
              id="cta-heading"
              variants={slideUp}
              className="text-4xl sm:text-5xl font-extrabold text-[#222831] tracking-tight leading-tight mb-4"
            >
              Join{' '}
              <span className="gradient-text">BookVerse</span>
              <br />
              <span className="text-3xl sm:text-4xl">Today.</span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              variants={slideUp}
              className="text-[#5a6475] text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto"
            >
              Start your reading journey in 30 seconds. Your books, your community, your analytics —
              all in one beautiful place.
            </motion.p>

            {/* Benefit checklist */}
            <motion.ul
              variants={staggerContainer}
              className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10"
              aria-label="Account benefits"
            >
              {BENEFITS.map((benefit) => (
                <motion.li
                  key={benefit}
                  variants={staggerChild}
                  className="flex items-center gap-2 text-sm text-[#5a6475]"
                >
                  <span
                    className="w-5 h-5 rounded-full bg-[#1F4D3A]/10 border border-[#1F4D3A]/20 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3 text-[#1F4D3A]" />
                  </span>
                  {benefit}
                </motion.li>
              ))}
            </motion.ul>

            {/* CTA Buttons */}
            <motion.div
              variants={staggerChild}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button
                className="btn btn-primary btn-lg w-full sm:w-auto"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Create your free BookVerse account"
              >
                Create Free Account
                <ArrowRight className="w-4.5 h-4.5" aria-hidden="true" />
              </motion.button>
              <motion.button
                className="btn btn-secondary btn-lg w-full sm:w-auto"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Explore the book catalogue without signing up"
              >
                Explore Books
              </motion.button>
            </motion.div>

            {/* Fine print */}
            <motion.p
              variants={staggerChild}
              className="mt-6 text-xs text-[#9aa3af]"
            >
              No credit card required · GDPR compliant · Delete your account anytime
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
