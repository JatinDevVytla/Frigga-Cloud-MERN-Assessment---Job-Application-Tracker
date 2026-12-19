import { useState } from 'react';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import Wordmark from '../components/Wordmark.jsx';
import { ErrorBox, btnPrimary, inputCls, labelCls } from '../components/ui.jsx';
import { formatError } from '../services/api.js';

export default function AuthPage({ expired, onLogin, onRegister }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await (isRegister ? onRegister(email, password) : onLogin(email, password));
    } catch (err) {
      setError(formatError(err));
      setBusy(false);
    }
  }

  return (
    <main id="main-content" className="min-h-screen flex flex-col items-center justify-center px-gutter-lg sm:px-gutter-xl py-section scanlines relative">
      <header className="text-center mb-section flex flex-col items-center gap-gutter-sm">
        <h1><Wordmark className="text-wordmark-hero-mobile sm:text-wordmark-hero" /></h1>
        <p className="font-body text-body-md text-surface-secondary">Track every round. Beat the pipeline.</p>
      </header>

      <section aria-labelledby="auth-heading" className="w-full max-w-[420px] bg-surface border border-border p-gutter-xl animate-panel-enter">
        <div className="flex items-center justify-between border-b border-divider pb-gutter-md mb-gutter-xl">
          <h2 id="auth-heading" className="font-headline text-headline-lg text-on-surface">
            {isRegister ? 'Create account' : 'Sign in'}
          </h2>
          <span className="font-label text-label-xs uppercase text-surface-muted">ACCESS</span>
        </div>

        {expired && !error && (
          <div className="mb-gutter-lg"><ErrorBox>Session expired. Sign in to continue.</ErrorBox></div>
        )}
        {error && <div className="mb-gutter-lg"><ErrorBox>{error}</ErrorBox></div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="email" className={labelCls}>EMAIL</label>
            <input
              id="email" type="email" required autoComplete="email" placeholder="you@domain.com"
              value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls}
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="password" className={labelCls}>PASSWORD</label>
            <div className="relative flex items-center">
              <input
                id="password" type={showPassword ? 'text' : 'password'} required
                minLength={isRegister ? 8 : undefined} maxLength={72} placeholder="••••••••"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                value={password} onChange={(e) => setPassword(e.target.value)}
                className={`${inputCls} pr-10`}
              />
              <button
                type="button" onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}
                className="absolute right-2 w-7 h-7 inline-flex items-center justify-center text-surface-secondary hover:text-primary transition-colors duration-hover-snap"
              >
                {showPassword ? <EyeSlash size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
              </button>
            </div>
            {isRegister && <p className="font-body text-body-sm text-surface-muted">8 to 72 characters.</p>}
          </div>

          <button type="submit" disabled={busy} className={`${btnPrimary} w-full mt-gutter-xs py-gutter-md px-gutter-lg glow-primary`}>
            {busy ? 'PLEASE WAIT' : isRegister ? 'CREATE ACCOUNT' : 'SIGN IN'}
          </button>
        </form>

        <footer className="mt-gutter-xl pt-gutter-lg border-t border-divider flex justify-center">
          <button
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="font-label text-label-sm uppercase text-surface-secondary hover:text-primary transition-colors duration-hover-snap"
          >
            {isRegister ? 'I ALREADY HAVE AN ACCOUNT' : 'CREATE AN ACCOUNT'}
          </button>
        </footer>
      </section>
    </main>
  );
}
