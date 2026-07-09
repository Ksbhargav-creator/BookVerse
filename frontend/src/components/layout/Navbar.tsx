// ============================================================
// BookVerse — Navbar Component
// Sticky navbar with scroll-based glass effect, mobile menu.
// ============================================================

import { useState, useEffect, type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookMarked, Menu, X } from 'lucide-react';

// Inline GitHub SVG mark (lucide-react removed the Github icon)
const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
import { useScrollY } from '../../hooks/useScrollY';
import { NAV_LINKS } from '../../app/constants';
import { scrollToSection } from '../../utils/helpers';
import AuthModal from '../common/AuthModal';

export const Navbar: FC = () => {
  const scrollY = useScrollY();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin'|'signup'>('signin');
  const isScrolled = scrollY > 20;

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith('#')) {
      scrollToSection(href);
    } else {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  const headerClass = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-[#FAF8F4]/92 backdrop-blur-xl border-[#e8e3db] shadow-[0_1px_0_0_rgba(232,227,219,0.8)]' : 'bg-transparent border-transparent'}`;

  return (
    <>
      <motion.header
        className={headerClass}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        role="banner"
      >
        <div className="container-custom">
          <nav
            className="flex items-center justify-between h-16 lg:h-[70px]"
            aria-label="Main navigation"
          >
            {/* ── Logo ── */}
            <motion.a
              href="/"
              className="flex items-center gap-2.5 no-underline group"
              aria-label="BookVerse — return to home"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-9 h-9 rounded-xl bg-[#1F4D3A] flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-200">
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
            </motion.a>

            {/* ── Desktop Nav Links ── */}
            <div
              className="hidden lg:flex items-center gap-1"
              role="list"
            >
              {NAV_LINKS.map((link) => (
                <motion.div key={link.label} role="listitem" whileHover={{ y: -1 }}>
                  {link.href.startsWith('#') ? (
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="
                        px-3.5 py-2 rounded-lg text-sm font-medium
                        text-[#5a6475] hover:text-[#222831] hover:bg-black/5
                        transition-all duration-150 cursor-pointer
                      "
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex items-center gap-1.5 px-3.5 py-2 rounded-lg
                        text-sm font-medium text-[#5a6475]
                        hover:text-[#222831] hover:bg-black/5
                        transition-all duration-150
                      "
                      aria-label={`${link.label} (opens in new tab)`}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                       {link.label}
                    </a>
                  )}
                </motion.div>
              ))}
            </div>

            {/* ── Desktop CTA Buttons ── */}
            <div className="hidden lg:flex items-center gap-3">
              <motion.button
                onClick={() => {}}
                className="btn btn-ghost text-sm"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Sign in to your account"
              >
                Sign In
              </motion.button>
              <motion.button
                onClick={() => {}}
                className="btn btn-primary text-sm"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Create a new BookVerse account"
              >
                Get Started
              </motion.button>
            </div>

            {/* ── Mobile Hamburger ── */}
            <motion.button
              className="
                lg:hidden flex items-center justify-center
                w-10 h-10 rounded-xl
                text-[#5a6475] hover:text-[#222831] hover:bg-black/5
                transition-colors duration-150
              "
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              whileTap={{ scale: 0.92 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="w-5 h-5" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </nav>
        </div>
      </motion.header>

      {/* ── Mobile Menu Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.nav
              id="mobile-menu"
              className="
                fixed top-16 left-0 right-0 z-50 lg:hidden
                bg-[#FAF8F4] border-b border-[#e8e3db]
                shadow-xl overflow-y-auto
              "
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="navigation"
              aria-label="Mobile navigation"
            >
              <div className="container-custom py-4 space-y-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.href)}
                    className="
                      w-full text-left flex items-center gap-3
                      px-4 py-3.5 rounded-xl text-base font-medium
                      text-[#5a6475] hover:text-[#222831] hover:bg-black/5
                      transition-all duration-150
                    "
                  >
                    {!link.href.startsWith('#') && (
                      <GithubIcon className="w-4 h-4 text-[#9aa3af]" />
                    )}
                    {link.label}
                  </button>
                ))}

                <div className="pt-3 pb-2 border-t border-[#e8e3db] mt-3 flex flex-col gap-2.5">
                  <button className="btn btn-secondary w-full justify-center" onClick={() => { setAuthMode('signin'); setAuthOpen(true); setMobileOpen(false);} }>
                    Sign In
                  </button>
                  <button className="btn btn-primary w-full justify-center" onClick={() => { setAuthMode('signup'); setAuthOpen(true); setMobileOpen(false);} }>
                    Get Started — It's Free
                  </button>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
      <AuthModal open={authOpen} initialMode={authMode} onClose={() => setAuthOpen(false)} />
    </>
  );
};
