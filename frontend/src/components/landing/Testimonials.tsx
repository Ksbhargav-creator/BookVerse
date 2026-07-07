// ============================================================
// BookVerse — Testimonials Section
// Three reader testimonial cards with avatar, quote, rating.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { StarRating } from '../common/StarRating';
import { TESTIMONIALS } from '../../app/constants';
import { staggerContainer, staggerChild, slideUp } from '../../utils/animations';
import type { Testimonial } from '../../types';

// ── Single Testimonial Card ──────────────────────────────────

interface TestimonialCardProps {
  testimonial: Testimonial;
  featured?: boolean;
}

const TestimonialCard: FC<TestimonialCardProps> = ({ testimonial, featured = false }) => {
  const { user, quote, rating, booksRead } = testimonial;

  return (
    <motion.article
      variants={staggerChild}
      className={`
        relative flex flex-col p-7 rounded-2xl
        border transition-all duration-300
        ${featured
          ? 'bg-[#1F4D3A] border-[#2d6b52] shadow-[0_24px_48px_rgba(31,77,58,0.25)] ring-1 ring-[#1F4D3A]/20 scale-[1.02]'
          : 'bg-white border-[#e8e3db] shadow-[0_2px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.10)] hover:-translate-y-1'
        }
      `}
      aria-label={`Testimonial from ${user.displayName}`}
    >
      {/* Quote icon */}
      <Quote
        className={`w-8 h-8 mb-5 opacity-30 ${featured ? 'text-white' : 'text-[#1F4D3A]'}`}
        aria-hidden="true"
      />

      {/* Stars */}
      <StarRating
        rating={rating}
        size="md"
        showValue={false}
        className="mb-4"
      />

      {/* Quote text */}
      <blockquote
        className={`
          flex-1 font-serif italic text-base leading-relaxed mb-6
          ${featured ? 'text-white/90' : 'text-[#222831]'}
        `}
      >
        "{quote}"
      </blockquote>

      {/* Divider */}
      <div
        className={`h-px mb-5 ${featured ? 'bg-white/15' : 'bg-[#e8e3db]'}`}
        aria-hidden="true"
      />

      {/* User info */}
      <div className="flex items-center gap-3">
        <div className="avatar w-11 h-11 ring-2 ring-offset-2 ring-offset-transparent ring-white/20">
          <img
            src={user.avatarUrl}
            alt={`Avatar of ${user.displayName}`}
            className="w-full h-full object-cover rounded-full bg-stone-100"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold leading-none mb-0.5 ${featured ? 'text-white' : 'text-[#222831]'}`}>
            {user.displayName}
          </p>
          <p className={`text-xs ${featured ? 'text-white/55' : 'text-[#9aa3af]'}`}>
            @{user.username}
          </p>
        </div>
        <div
          className={`
            flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold
            ${featured
              ? 'bg-white/15 text-white/80'
              : 'bg-[#f0f7f4] text-[#1F4D3A]'
            }
          `}
          aria-label={`${booksRead} books read`}
        >
          {booksRead} books
        </div>
      </div>
    </motion.article>
  );
};

// ── Testimonials Section ─────────────────────────────────────

export const Testimonials: FC = () => {
  return (
    <section
      id="community"
      className="section-padding bg-[#FAF8F4]"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-custom">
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
            Reader Stories
          </motion.p>
          <motion.h2
            id="testimonials-heading"
            variants={slideUp}
            className="text-3xl sm:text-4xl font-extrabold text-[#222831] tracking-tight mb-4"
          >
            Readers Who{' '}
            <span className="gradient-text">Love BookVerse</span>
          </motion.h2>
          <motion.p
            variants={slideUp}
            className="text-[#5a6475] text-base sm:text-lg leading-relaxed"
          >
            Don't take our word for it. Here's what our community has to say
            about their reading experience.
          </motion.p>
        </motion.div>

        {/* ── Testimonial Cards ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              featured={index === 1} // Middle card is featured
            />
          ))}
        </motion.div>

        {/* ── Aggregate rating ── */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <StarRating rating={4.9} size="lg" />
          </div>
          <p className="text-sm text-[#5a6475]">
            Rated <span className="font-semibold text-[#222831]">4.9/5</span> by over{' '}
            <span className="font-semibold text-[#222831]">12,000</span> readers worldwide
          </p>
        </motion.div>
      </div>
    </section>
  );
};
