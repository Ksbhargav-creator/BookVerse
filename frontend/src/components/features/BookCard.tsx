// ============================================================
// BookVerse — BookCard Component
// Displays a book with cover, title, author, rating, genre.
// Used in the Featured Books horizontal scroll section.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { StarRating } from '../common/StarRating';
import { cardHover } from '../../utils/animations';
import { truncate } from '../../utils/helpers';
import type { Book } from '../../types';

interface BookCardProps {
  book: Book;
  index?: number;
}

export const BookCard: FC<BookCardProps> = ({ book, index = 0 }) => {
  const { title, author, coverUrl, rating, genre, pageCount, publishedYear } = book;

  return (
    <motion.article
      className="group relative flex-shrink-0 w-[175px] sm:w-[190px] cursor-pointer"
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      animate="rest"
      aria-label={`${title} by ${author}`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Book Cover */}
      <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-stone-100 shadow-md mb-3 ring-1 ring-black/5">
        <img
          src={coverUrl}
          alt={`Cover of ${title}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            // Fallback to a gradient placeholder on image load failure
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Hover overlay with quick info */}
        <div
          className="
            absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent
            opacity-0 group-hover:opacity-100 transition-opacity duration-300
            flex flex-col justify-end p-3
          "
          aria-hidden="true"
        >
          <div className="flex items-center gap-1.5 text-white/90">
            <BookOpen className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">
              {pageCount ? `${pageCount} pages` : 'View book'}
            </span>
          </div>
          {publishedYear && (
            <span className="text-xs text-white/70 mt-0.5">{publishedYear}</span>
          )}
        </div>

        {/* Genre badge */}
        <div className="absolute top-2 left-2">
          <span
            className="
              inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold
              bg-white/90 text-[#1F4D3A] backdrop-blur-sm
              ring-1 ring-black/5
            "
          >
            {genre}
          </span>
        </div>
      </div>

      {/* Book Info */}
      <div className="space-y-1 px-0.5">
        <h3
          className="text-sm font-semibold text-[#222831] leading-tight line-clamp-2 group-hover:text-[#1F4D3A] transition-colors duration-200"
          title={title}
        >
          {truncate(title, 40)}
        </h3>

        <p className="text-xs text-[#5a6475] truncate">{author}</p>

        <StarRating rating={rating} size="sm" showValue className="mt-1" />
      </div>
    </motion.article>
  );
};
