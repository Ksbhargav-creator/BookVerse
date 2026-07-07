// ============================================================
// BookVerse — Footer Component
// Full-featured footer with nav groups, socials, copyright.
// ============================================================

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { BookMarked } from 'lucide-react';
import { FOOTER_LINKS, SOCIAL_LINKS } from '../../app/constants';
import { staggerContainer, fadeIn } from '../../utils/animations';
import type { SocialLink } from '../../types';

// ── Inline Social SVG Icons ─────────────────────────────────
// lucide-react v1.x removed Github, Twitter, Linkedin icons

const GitHubSVG = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const TwitterSVG = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInSVG = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramSVG = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// ── Social Icon Map ──────────────────────────────────────────

const SOCIAL_ICONS: Record<SocialLink['platform'], FC<{ className?: string }>> = {
  github: GitHubSVG,
  twitter: TwitterSVG,
  linkedin: LinkedInSVG,
  instagram: InstagramSVG,
};

// ── Social Button ────────────────────────────────────────────

const SocialButton: FC<{ link: SocialLink }> = ({ link }) => {
  const Icon = SOCIAL_ICONS[link.platform];
  const labels: Record<SocialLink['platform'], string> = {
    github: 'GitHub repository (opens in new tab)',
    twitter: 'Twitter / X profile (opens in new tab)',
    linkedin: 'LinkedIn profile (opens in new tab)',
    instagram: 'Instagram profile (opens in new tab)',
  };

  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        w-9 h-9 rounded-xl flex items-center justify-center
        border border-[#e8e3db] text-[#9aa3af]
        hover:text-[#1F4D3A] hover:border-[#1F4D3A]/30 hover:bg-[#f0f7f4]
        transition-all duration-150
      "
      aria-label={labels[link.platform]}
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
    >
      <Icon className="w-4 h-4" />
    </motion.a>
  );
};

// ── Footer ───────────────────────────────────────────────────

export const Footer: FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[#FAF8F4] border-t border-[#e8e3db]"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="container-custom">
        {/* ── Main Footer Content ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 py-14"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Brand Column */}
          <motion.div
            variants={fadeIn}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Logo */}
            <a
              href="/"
              className="flex items-center gap-2.5 w-fit"
              aria-label="BookVerse — home"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1F4D3A] flex items-center justify-center shadow-sm">
                <BookMarked className="w-5 h-5 text-white" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold text-[#222831] tracking-tight">
                  Book<span className="text-[#1F4D3A]">Verse</span>
                </span>
                <span className="text-[10px] text-[#9aa3af] font-medium tracking-widest uppercase">
                  For Readers
                </span>
              </div>
            </a>

            {/* Tagline */}
            <p className="text-sm text-[#5a6475] leading-relaxed max-w-xs">
              The modern social platform for book lovers. Discover, track, review,
              and connect with readers worldwide.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2" aria-label="Social media links">
              {SOCIAL_LINKS.map((link) => (
                <SocialButton key={link.platform} link={link} />
              ))}
            </div>
          </motion.div>

          {/* Product Links */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#222831] mb-5">
              Product
            </h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#5a6475] hover:text-[#1F4D3A] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Community Links */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#222831] mb-5">
              Community
            </h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.community.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#5a6475] hover:text-[#1F4D3A] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#222831] mb-5">
              Company
            </h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#5a6475] hover:text-[#1F4D3A] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* ── Bottom Bar ── */}
        <div className="border-t border-[#e8e3db] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9aa3af]">
            © {currentYear} BookVerse. All rights reserved. Built with ❤️ for readers.
          </p>
          <div className="flex items-center gap-5">
            {[
              { label: 'Privacy Policy', href: '#privacy' },
              { label: 'Terms of Service', href: '#terms' },
              { label: 'Cookie Policy', href: '#cookies' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-[#9aa3af] hover:text-[#1F4D3A] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
