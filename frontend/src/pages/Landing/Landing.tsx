// ============================================================
// BookVerse — Landing Page
// Assembles all landing sections in the correct order.
// ============================================================

import type { FC } from 'react';
import { Hero } from '../../components/landing/Hero';
import { FeaturedBooks } from '../../components/landing/FeaturedBooks';
import { Features } from '../../components/landing/Features';
import { Stats } from '../../components/landing/Stats';
import { Testimonials } from '../../components/landing/Testimonials';
import { CTA } from '../../components/landing/CTA';

/**
 * Landing page — publicly accessible, no auth required.
 * Composed of discrete, independently animated sections.
 */
const Landing: FC = () => {
  return (
    <main id="main-content" aria-label="BookVerse landing page">
      {/* 1. Hero — headline, search, CTA, illustration */}
      <Hero />

      {/* 2. Featured Books — horizontal scroll carousel */}
      <FeaturedBooks />

      {/* 3. Features — 6-card platform overview */}
      <Features />

      {/* 4. Stats — animated counters on dark background */}
      <Stats />

      {/* 5. Testimonials — reader reviews */}
      <Testimonials />

      {/* 6. CTA — final conversion section */}
      <CTA />
    </main>
  );
};

export default Landing;
