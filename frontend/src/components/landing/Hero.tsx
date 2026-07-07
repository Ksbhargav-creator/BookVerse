// ============================================================
// BookVerse — Hero Section
// Large headline, subtitle, search bar (UI), CTAs, stats cards,
// and an elegant book-stack illustration.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, BookOpen, Sparkles, TrendingUp, Users } from 'lucide-react';
import { fadeIn, slideUp, staggerContainer, staggerChild, scaleIn } from '../../utils/animations';

// ── Floating stat mini-cards data ──────────────────────────
const HERO_STATS = [
  { icon: BookOpen,    label: 'Books',    value: '2.5M+',  color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  { icon: Users,       label: 'Readers',  value: '850K+',  color: 'bg-sky-50 text-sky-700 border-sky-100' },
  { icon: TrendingUp,  label: 'Reviews',  value: '4.2M+',  color: 'bg-violet-50 text-violet-700 border-violet-100' },
  { icon: Sparkles,    label: 'Rec Score', value: '98.2%', color: 'bg-amber-50 text-amber-700 border-amber-100' },
];

export const Hero: FC = () => {
  return (
    <section
      id="hero"
      className="
        relative min-h-[100dvh] flex flex-col justify-center
        pt-24 pb-16 overflow-hidden
        bg-[#FAF8F4]
      "
      aria-label="Hero section"
    >
      {/* ── Background decorative elements ── */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top-right blob */}
        <div className="
          absolute -top-32 -right-32 w-[600px] h-[600px]
          rounded-full
          bg-gradient-to-br from-[#1F4D3A]/8 via-[#4da88e]/6 to-transparent
          blur-3xl
        " />
        {/* Bottom-left blob */}
        <div className="
          absolute -bottom-40 -left-40 w-[500px] h-[500px]
          rounded-full
          bg-gradient-to-tr from-[#E8A317]/8 via-[#f8ca5f]/5 to-transparent
          blur-3xl
        " />
        {/* Center subtle ring */}
        <div className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[800px] h-[800px] rounded-full
          border border-[#1F4D3A]/5
        " />
        <div className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[1100px] h-[1100px] rounded-full
          border border-[#1F4D3A]/3
        " />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Text Content ── */}
          <motion.div
            className="flex flex-col max-w-xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={staggerChild} className="mb-6">
              <span className="
                inline-flex items-center gap-2
                px-3.5 py-1.5 rounded-full
                bg-[#1F4D3A]/8 border border-[#1F4D3A]/15
                text-xs font-semibold text-[#1F4D3A] uppercase tracking-wider
              ">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                The Modern Reading Platform
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={staggerChild}
              className="text-5xl sm:text-6xl lg:text-[64px] font-extrabold text-[#222831] leading-[1.08] tracking-[-0.03em] mb-6"
            >
              Discover Your{' '}
              <span className="relative inline-block">
                <span className="gradient-text">Next Favorite</span>
              </span>{' '}
              Book.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={staggerChild}
              className="text-lg sm:text-xl text-[#5a6475] leading-relaxed mb-8 max-w-lg"
            >
              Track every page, write meaningful reviews, and get recommendations
              so accurate, you'll wonder if we read your mind.{' '}
              <span className="text-[#222831] font-medium">Join 850,000+ readers</span> who've found their community.
            </motion.p>

            {/* Search Bar (UI only) */}
            <motion.div variants={staggerChild} className="mb-8">
              <div
                className="
                  relative flex items-center w-full max-w-lg
                  bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.08)]
                  border border-[#e8e3db] hover:border-[#1F4D3A]/40
                  transition-colors duration-200
                  focus-within:border-[#1F4D3A]/60
                  focus-within:shadow-[0_2px_16px_rgba(31,77,58,0.12)]
                "
                role="search"
              >
                <Search
                  className="absolute left-4 w-5 h-5 text-[#9aa3af] pointer-events-none flex-shrink-0"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  placeholder="Search books, authors, genres…"
                  className="
                    w-full pl-12 pr-[4.5rem] py-4
                    bg-transparent rounded-2xl
                    text-sm text-[#222831] placeholder:text-[#9aa3af]
                    outline-none font-medium
                  "
                  aria-label="Search books, authors, or genres"
                />
                <motion.button
                  className="
                    absolute right-2.5
                    flex items-center justify-center
                    w-10 h-10 rounded-xl bg-[#1F4D3A]
                    text-white
                    shadow-sm hover:shadow-md hover:bg-[#1a4132]
                    transition-all duration-150
                  "
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Execute search"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>
              <p className="text-xs text-[#9aa3af] mt-2.5 ml-1">
                Try{' '}
                {['Dune', 'Atomic Habits', 'The Alchemist'].map((s, i, arr) => (
                  <span key={s}>
                    <button
                      className="text-[#1F4D3A] font-medium hover:underline cursor-pointer"
                      aria-label={`Search for ${s}`}
                    >
                      {s}
                    </button>
                    {i < arr.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={staggerChild}
              className="flex flex-wrap items-center gap-3"
            >
              <motion.button
                className="btn btn-primary btn-lg"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Browse the book catalogue"
              >
                <BookOpen className="w-4.5 h-4.5" aria-hidden="true" />
                Browse Books
              </motion.button>
              <motion.button
                className="btn btn-secondary btn-lg"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Start tracking your reading"
              >
                Start Reading
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={staggerChild} className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2" aria-hidden="true">
                {['aisha', 'marcus', 'sofia', 'james', 'priya'].map((seed) => (
                  <img
                    key={seed}
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`}
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-white bg-stone-100"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-[#5a6475] mt-0.5">
                  <span className="font-semibold text-[#222831]">4.9/5</span> from 12,000+ reviews
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Illustration / Book Stack ── */}
          <motion.div
            className="hidden lg:flex items-center justify-center relative"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
          >
            <HeroIllustration />
          </motion.div>
        </div>

        {/* ── Floating Stat Cards ── */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-16 lg:mt-20"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {HERO_STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              className="
                card card-hover
                flex items-center gap-3.5 p-4
              "
              aria-label={`${stat.value} ${stat.label}`}
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                <stat.icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-[#222831] leading-none">
                  {stat.value}
                </p>
                <p className="text-xs text-[#9aa3af] mt-0.5 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ── Hero Illustration — hand-crafted SVG book stack ─────────────────────────

const HeroIllustration: FC = () => (
  <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-center">
    {/* Outer glow ring */}
    <div
      className="absolute w-[380px] h-[380px] rounded-full bg-gradient-to-br from-[#1F4D3A]/10 to-[#E8A317]/5 blur-2xl"
      aria-hidden="true"
    />

    {/* Main card — currently reading */}
    <motion.div
      className="relative z-20 card w-[220px] p-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)]"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <div className="w-full aspect-[2/3] rounded-xl bg-gradient-to-br from-[#1F4D3A] to-[#4da88e] mb-4 flex items-center justify-center shadow-inner">
        <div className="text-center px-3">
          <BookOpen className="w-10 h-10 text-white/90 mx-auto mb-2" strokeWidth={1.25} />
          <p className="text-white/80 text-[11px] font-medium leading-tight">Currently Reading</p>
          <p className="text-white text-sm font-bold mt-1 leading-tight">Dune</p>
          <p className="text-white/70 text-[10px]">Frank Herbert</p>
        </div>
      </div>
      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-[#9aa3af] mb-1.5">
          <span>Progress</span>
          <span className="font-semibold text-[#1F4D3A]">68%</span>
        </div>
        <div className="w-full h-2 bg-[#f0f7f4] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#1F4D3A] to-[#4da88e]"
            initial={{ width: '0%' }}
            animate={{ width: '68%' }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.div>

    {/* Floating card — review */}
    <motion.div
      className="absolute -left-8 top-[30%] z-10 card w-[160px] p-3.5 shadow-lg"
      animate={{ y: [0, 8, 0], rotate: [-2, -3, -2] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-[10px] font-bold">
          A
        </div>
        <div>
          <p className="text-xs font-semibold text-[#222831]">Aisha P.</p>
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => (
              <svg key={s} className="w-2.5 h-2.5 fill-amber-400" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <p className="text-[11px] text-[#5a6475] italic leading-tight line-clamp-3">
        "An absolute masterpiece. Completely changed how I view sci-fi."
      </p>
    </motion.div>

    {/* Floating card — stats */}
    <motion.div
      className="absolute -right-6 bottom-[25%] z-10 card w-[150px] p-3.5 shadow-lg"
      animate={{ y: [0, -8, 0], rotate: [2, 3, 2] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      aria-hidden="true"
    >
      <p className="text-[10px] font-semibold text-[#9aa3af] uppercase tracking-wider mb-2">This Month</p>
      <div className="space-y-1.5">
        {[
          { label: 'Books', value: '4' },
          { label: 'Pages', value: '1,204' },
          { label: 'Streak', value: '21 days 🔥' },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center">
            <span className="text-[11px] text-[#5a6475]">{label}</span>
            <span className="text-[11px] font-bold text-[#222831]">{value}</span>
          </div>
        ))}
      </div>
    </motion.div>

    {/* Recommendation badge */}
    <motion.div
      className="absolute top-[10%] right-0 z-30 bg-[#E8A317] text-white rounded-2xl px-3 py-2 shadow-lg shadow-amber-500/25"
      animate={{ y: [0, -5, 0], rotate: [0, 2, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5" />
        <span className="text-[11px] font-bold">New Pick</span>
      </div>
      <p className="text-[10px] text-white/80 mt-0.5">Matched 98.2%</p>
    </motion.div>
  </div>
);
