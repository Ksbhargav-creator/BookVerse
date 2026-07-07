// ============================================================
// BookVerse — Application Routes
// Central routing configuration using React Router v7.
// ============================================================

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { RootLayout } from '../components/layout/RootLayout';

// Lazy-load pages for code splitting
const Landing = lazy(() => import('../pages/Landing/Landing'));

// ── Loading Fallback ─────────────────────────────────────────

const PageLoader = () => (
  <div
    className="min-h-[100dvh] flex items-center justify-center bg-[#FAF8F4]"
    aria-live="polite"
    aria-busy="true"
    role="status"
  >
    <div className="flex flex-col items-center gap-4">
      {/* Animated logo mark */}
      <div className="w-12 h-12 rounded-2xl bg-[#1F4D3A] flex items-center justify-center animate-pulse shadow-lg shadow-[#1F4D3A]/20">
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      <div className="flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[#1F4D3A]/40"
            style={{ animation: `bounce 1s ease-in-out ${i * 0.16}s infinite` }}
          />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  </div>
);

// ── Router Definition ────────────────────────────────────────

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageLoader />}>
            <Landing />
          </Suspense>
        ),
      },
    ],
  },
]);

// ── Router Provider Component ────────────────────────────────

export const AppRouter = () => <RouterProvider router={router} />;
