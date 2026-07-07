// ============================================================
// BookVerse — Application Constants & Static Data
// ============================================================

import type { Book, Feature, NavLink, Stat, Testimonial, SocialLink } from '../types';

// ─── Navigation ──────────────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Community', href: '#community' },
  { label: 'GitHub', href: 'https://github.com/Ksbhargav-creator/BookVerse' },
];

// ─── Featured Books ───────────────────────────────────────────────────────────
// Using Open Library cover images for realistic placeholders

export const FEATURED_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    coverUrl: 'https://covers.openlibrary.org/b/id/8432472-L.jpg',
    rating: 4.1,
    genre: 'Classic Fiction',
    pageCount: 180,
    publishedYear: 1925,
  },
  {
    id: '2',
    title: 'Dune',
    author: 'Frank Herbert',
    coverUrl: 'https://covers.openlibrary.org/b/id/9255566-L.jpg',
    rating: 4.7,
    genre: 'Sci-Fi',
    pageCount: 412,
    publishedYear: 1965,
  },
  {
    id: '3',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverUrl: 'https://covers.openlibrary.org/b/id/10521270-L.jpg',
    rating: 4.8,
    genre: 'Self-Help',
    pageCount: 320,
    publishedYear: 2018,
  },
  {
    id: '4',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    coverUrl: 'https://covers.openlibrary.org/b/id/13183774-L.jpg',
    rating: 4.6,
    genre: 'Fantasy',
    pageCount: 310,
    publishedYear: 1937,
  },
  {
    id: '5',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    coverUrl: 'https://covers.openlibrary.org/b/id/8739161-L.jpg',
    rating: 4.4,
    genre: 'History',
    pageCount: 443,
    publishedYear: 2011,
  },
  {
    id: '6',
    title: '1984',
    author: 'George Orwell',
    coverUrl: 'https://covers.openlibrary.org/b/id/7222246-L.jpg',
    rating: 4.7,
    genre: 'Dystopian',
    pageCount: 328,
    publishedYear: 1949,
  },
  {
    id: '7',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    coverUrl: 'https://covers.openlibrary.org/b/id/8479916-L.jpg',
    rating: 4.3,
    genre: 'Fiction',
    pageCount: 208,
    publishedYear: 1988,
  },
  {
    id: '8',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    coverUrl: 'https://covers.openlibrary.org/b/id/8758207-L.jpg',
    rating: 4.5,
    genre: 'Philosophy',
    pageCount: 254,
    publishedYear: 180,
  },
];

// ─── Features ────────────────────────────────────────────────────────────────

export const FEATURES: Feature[] = [
  {
    id: 'track',
    icon: 'BookOpen',
    title: 'Track Reading',
    description:
      'Log every page turned. Set reading goals, track streaks, and visualize your literary journey over time.',
    color: 'emerald',
  },
  {
    id: 'reviews',
    icon: 'PenLine',
    title: 'Write Reviews',
    description:
      'Share rich, formatted reviews with the community. React to reviews, discuss interpretations, and debate endings.',
    color: 'amber',
  },
  {
    id: 'recommendations',
    icon: 'Sparkles',
    title: 'Smart Recommendations',
    description:
      'BookVerse learns your taste. Get hyper-personalized picks based on genres, moods, authors, and reading patterns.',
    color: 'violet',
  },
  {
    id: 'analytics',
    icon: 'BarChart3',
    title: 'Reading Analytics',
    description:
      'Dive deep into your data. Pages per day, genre breakdown, reading velocity, and year-in-review summaries.',
    color: 'sky',
  },
  {
    id: 'lists',
    icon: 'ListChecks',
    title: 'Reading Lists',
    description:
      'Curate and share thematic reading lists. Discover community-made lists and build your personal library.',
    color: 'rose',
  },
  {
    id: 'community',
    icon: 'Users',
    title: 'Community',
    description:
      'Follow friends and favourite readers. See what they\'re reading, share discoveries, and join book clubs.',
    color: 'teal',
  },
];

// ─── Statistics ───────────────────────────────────────────────────────────────

export const STATS: Stat[] = [
  { id: 'books', label: 'Books Catalogued', value: 2500000, suffix: '+', prefix: '' },
  { id: 'readers', label: 'Active Readers', value: 850000, suffix: '+', prefix: '' },
  { id: 'reviews', label: 'Reviews Written', value: 4200000, suffix: '+', prefix: '' },
  { id: 'hours', label: 'Reading Hours', value: 12000000, suffix: '+', prefix: '' },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    user: {
      displayName: 'Aisha Patel',
      username: 'aisha_reads',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aisha&backgroundColor=b6e3f4',
    },
    quote:
      "BookVerse completely changed how I experience books. The analytics alone are worth it — seeing my reading trends visualized is genuinely exciting. It's become a daily ritual.",
    rating: 5,
    booksRead: 143,
  },
  {
    id: '2',
    user: {
      displayName: 'Marcus Chen',
      username: 'marcusreads',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marcus&backgroundColor=ffdfbf',
    },
    quote:
      "I've tried every book-tracking app out there. BookVerse is the first one that actually feels premium. The recommendation engine is eerily accurate — it knew I'd love Piranesi before I did.",
    rating: 5,
    booksRead: 89,
  },
  {
    id: '3',
    user: {
      displayName: 'Sofia Rossi',
      username: 'sofia_bookworm',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia&backgroundColor=c0aede',
    },
    quote:
      "The community here is something special. I've found my book club, discovered genres I never thought I'd enjoy, and made real friends through shared reading lists. This is what Goodreads should have been.",
    rating: 5,
    booksRead: 217,
  },
];

// ─── Social Links ─────────────────────────────────────────────────────────────

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'github', href: 'https://github.com/Ksbhargav-creator/BookVerse' },
  { platform: 'twitter', href: 'https://twitter.com' },
  { platform: 'linkedin', href: 'https://linkedin.com' },
];

// ─── Footer Navigation ────────────────────────────────────────────────────────

export const FOOTER_LINKS = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'Changelog', href: '#changelog' },
  ],
  community: [
    { label: 'Book Clubs', href: '#clubs' },
    { label: 'Reading Lists', href: '#lists' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Leaderboard', href: '#leaderboard' },
  ],
  company: [
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '#blog' },
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
  ],
};
