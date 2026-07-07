// ============================================================
// BookVerse — Featured Books Section
// Horizontal scroll with snap, BookCard components.
// ============================================================

import { useRef, type FC } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { BookCard } from '../features/BookCard';
import { FEATURED_BOOKS } from '../../app/constants';
import { slideUp, staggerContainer } from '../../utils/animations';

export const FeaturedBooks: FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = direction === 'left' ? -400 : 400;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section
      id="featured-books"
      className="section-padding bg-[#FAF8F4]"
      aria-labelledby="featured-books-heading"
    >
      <div className="container-custom">
        {/* ── Section Header ── */}
        <motion.div
          className="flex items-end justify-between mb-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <div>
            <motion.p
              variants={slideUp}
              className="text-xs font-semibold uppercase tracking-widest text-[#1F4D3A] mb-3"
            >
              Curated Picks
            </motion.p>
            <motion.h2
              id="featured-books-heading"
              variants={slideUp}
              className="text-3xl sm:text-4xl font-extrabold text-[#222831] tracking-tight"
            >
              Featured Books
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-[#5a6475] mt-2 text-base max-w-md"
            >
              Handpicked by our community. From timeless classics to modern bestsellers.
            </motion.p>
          </div>

          {/* Desktop: View All + Scroll Controls */}
          <motion.div
            variants={slideUp}
            className="hidden sm:flex items-center gap-2"
          >
            {/* Scroll arrows */}
            <button
              onClick={() => scroll('left')}
              className="
                w-10 h-10 rounded-full flex items-center justify-center
                border border-[#e8e3db] bg-white
                text-[#5a6475] hover:text-[#222831] hover:border-[#1F4D3A]/30
                hover:shadow-sm transition-all duration-150
              "
              aria-label="Scroll left through featured books"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="
                w-10 h-10 rounded-full flex items-center justify-center
                border border-[#e8e3db] bg-white
                text-[#5a6475] hover:text-[#222831] hover:border-[#1F4D3A]/30
                hover:shadow-sm transition-all duration-150
              "
              aria-label="Scroll right through featured books"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <a
              href="#"
              className="ml-2 btn btn-ghost text-sm flex items-center gap-1.5"
              aria-label="View all featured books"
            >
              View All
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        {/* ── Horizontal Scroll Track ── */}
        <div className="relative">
          {/* Left fade gradient */}
          <div
            className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#FAF8F4] to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />
          {/* Right fade gradient */}
          <div
            className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#FAF8F4] to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-6 pt-2 hide-scrollbar snap-scroll-x -mx-5 px-5"
            role="list"
            aria-label="Featured books carousel"
          >
            {FEATURED_BOOKS.map((book, index) => (
              <div key={book.id} role="listitem">
                <BookCard book={book} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: View All button */}
        <motion.div
          className="mt-6 flex justify-center sm:hidden"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <a
            href="#"
            className="btn btn-secondary"
            aria-label="View all featured books"
          >
            View All Books
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
