// ============================================================
// BookVerse — Core Type Definitions
// ============================================================

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  rating: number;
  genre: string;
  pageCount?: number;
  publishedYear?: number;
  description?: string;
  isbn?: string;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  rating: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  likes: number;
}

export interface User {
  id: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  bio?: string;
  booksRead: number;
  followers: number;
  following: number;
  joinedAt: string;
}

export interface Testimonial {
  id: string;
  user: Pick<User, 'displayName' | 'username' | 'avatarUrl'>;
  quote: string;
  rating: number;
  booksRead: number;
}

export interface Feature {
  id: string;
  icon: string; // Lucide icon name
  title: string;
  description: string;
  color: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: 'github' | 'twitter' | 'linkedin' | 'instagram';
  href: string;
}

// Utility type for animation variants
export type AnimationVariant = 'fadeIn' | 'slideUp' | 'slideLeft' | 'slideRight';
