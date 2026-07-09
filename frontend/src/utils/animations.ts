// ============================================================
// BookVerse — Framer Motion Animation Variants
// ============================================================

import type { Variants } from 'framer-motion';

/** Standard fade-in used for section entrances */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

/** Slide up from below with opacity */
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Staggered container — children animate in sequence */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

/** Individual stagger child */
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Slide in from left */
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Slide in from right */
export const slideRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Scale up with spring */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
  },
};

/** Card hover lift */
export const cardHover: Variants = {
  rest: { y: 0, boxShadow: '0 1px 3px 0 rgba(0,0,0,0.06)' },
  hover: {
    y: -6,
    boxShadow: '0 20px 40px -8px rgba(0,0,0,0.12)',
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Number counter animation helper */
export const counterVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },
};

/** Navbar scroll appearance */
export const navbarVariants: Variants = {
  top: {
    backgroundColor: 'rgba(250, 248, 244, 0)',
    backdropFilter: 'blur(0px)',
    boxShadow: 'none',
    borderBottomColor: 'rgba(232, 227, 219, 0)',
  },
  scrolled: {
    backgroundColor: 'rgba(250, 248, 244, 0.92)',
    backdropFilter: 'blur(12px)',
    boxShadow: '0 1px 0 0 rgba(232, 227, 219, 0.8)',
    borderBottomColor: 'rgba(232, 227, 219, 0.8)',
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};
