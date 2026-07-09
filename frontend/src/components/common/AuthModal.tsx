import type { FC } from 'react';
import { useState } from 'react';
import { X } from 'lucide-react';

type Mode = 'signin' | 'signup';

export const AuthModal: FC<{
  open: boolean;
  initialMode?: Mode;
  onClose: () => void;
}> = ({ open, initialMode = 'signin', onClose }) => {
  const [mode, setMode] = useState<Mode>(initialMode);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
        <button className="absolute top-3 right-3 text-[#5a6475]" onClick={onClose} aria-label="Close dialog">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-2xl font-bold text-[#222831] mb-1">
          {mode === 'signin' ? 'Sign in' : 'Create an account'}
        </h3>
        <p className="text-sm text-[#5a6475] mb-4">
          {mode === 'signin'
            ? 'Welcome back — sign in to continue.'
            : 'Create a new account to get started.'}
        </p>

        <div className="space-y-3">
          {mode === 'signup' && (
            <button className="w-full flex items-center gap-2 justify-center px-4 py-2 rounded-md border border-[#e8e3db] hover:shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 48 48" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.27 1.53 8.15 2.8l6.03-6.03C35.5 3.54 30.07 1 24 1 14.98 1 6.9 6.9 3.5 14.78l7.2 5.57C12.6 14.43 17.7 9.5 24 9.5z"/>
                <path fill="#34A853" d="M46.5 24c0-1.6-.13-2.8-.4-4.02H24v7.6h12.9c-.55 3.1-2.58 5.8-5.5 7.56l8.4 6.48C44.9 38.04 46.5 31.5 46.5 24z"/>
                <path fill="#4A90E2" d="M10.7 29.35A14.35 14.35 0 0 1 9 24c0-1.9.33-3.73.95-5.42L3.5 13.99C1.27 17.58 0 21.63 0 26c0 4.12 1.03 7.98 2.85 11.45l7.85-8.1z"/>
                <path fill="#FBBC05" d="M24 46c6.07 0 11.5-2.07 15.5-5.57l-8.4-6.48C30.27 35.47 27.54 36.5 24 36.5c-6.3 0-11.4-4.93-12.98-11.35l-7.2 5.57C6.9 41.1 14.98 47 24 47z"/>
              </svg>
              Continue with Google
            </button>
          )}

          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="sr-only">Email</label>
              <input type="email" placeholder="Email" className="w-full px-3 py-2 border rounded-md border-[#e8e3db] placeholder:text-[#9aa3af]" />
            </div>

            <div>
              <label className="sr-only">Password</label>
              <input type="password" placeholder="Password" className="w-full px-3 py-2 border rounded-md border-[#e8e3db] placeholder:text-[#9aa3af]" />
            </div>

            {mode === 'signup' && (
              <div>
                <label className="sr-only">Confirm password</label>
                <input type="password" placeholder="Confirm password" className="w-full px-3 py-2 border rounded-md border-[#e8e3db] placeholder:text-[#9aa3af]" />
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <button className="btn btn-primary w-full" type="submit">
                {mode === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-4 text-sm text-[#5a6475]">
          {mode === 'signin' ? (
            <>
              New here?{' '}
              <button className="text-[#1F4D3A] font-medium" onClick={() => setMode('signup')}>Create an account</button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button className="text-[#1F4D3A] font-medium" onClick={() => setMode('signin')}>Sign in</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
