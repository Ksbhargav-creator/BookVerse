// ============================================================
// BookVerse — Root Layout
// Wraps every page with Navbar and Footer.
// Applies skip-to-content for accessibility.
// ============================================================

import type { FC } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const RootLayout: FC = () => {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#FAF8F4]">
      {/* Skip navigation — keyboard accessibility */}
      <a
        href="#main-content"
        className="
          sr-only focus:not-sr-only
          fixed top-4 left-4 z-[9999]
          btn btn-primary text-sm
          focus:ring-2 focus:ring-[#1F4D3A] focus:ring-offset-2
        "
      >
        Skip to main content
      </a>

      {/* Sticky Navbar */}
      <Navbar />

      {/* Page Content — grows to fill space */}
      <div className="flex-1">
        <Outlet />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};
