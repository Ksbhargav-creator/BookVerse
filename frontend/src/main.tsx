// ============================================================
// BookVerse — Entry Point
// ============================================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './app/App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    '[BookVerse] Root element #root not found. Check your index.html.',
  );
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
