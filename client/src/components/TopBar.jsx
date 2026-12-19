import { useEffect, useRef, useState } from 'react';
import { CaretDown, MagnifyingGlass, SignOut } from '@phosphor-icons/react';
import Wordmark from './Wordmark.jsx';
import { StageTabs } from './Filters.jsx';
import { useEscape } from '../hooks/useEscape.js';
import { btnPrimary } from './ui.jsx';

export default function TopBar({ email, search, onSearch, onAdd, onSignOut, counts, stage, onStage }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  useEscape(() => setOpen(false), open);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 bg-canvas border-b border-divider z-30">
      <div className="max-w-[1280px] mx-auto h-topbar px-gutter-lg lg:px-gutter-xl flex items-center gap-gutter-lg lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-gutter-xl">
        <div className="flex items-center gap-gutter-md shrink-0">
          <Wordmark className="text-wordmark-nav" />
          <span className="hidden lg:inline text-surface-muted font-body text-body-sm" aria-hidden="true">/</span>
          <span className="hidden lg:inline font-label text-label-sm uppercase text-surface-secondary">APPLICATIONS</span>
        </div>

        <div className="flex-1 w-full max-w-xl mx-auto">
          <label className="relative flex items-center w-full">
            <span className="sr-only">Search companies</span>
            <MagnifyingGlass size={16} aria-hidden="true" className="absolute left-gutter-md text-surface-secondary pointer-events-none" />
            <input
              type="search" maxLength={100} placeholder="search companies..." value={search}
              onChange={(e) => onSearch(e.target.value)}
              className="w-full bg-surface text-on-surface font-body text-body-sm lg:text-body-md pl-9 pr-gutter-md py-1.5 border border-border rounded-none placeholder:text-surface-muted"
            />
          </label>
        </div>

        <div className="hidden lg:flex items-center gap-gutter-md">
          <button type="button" onClick={onAdd} className={`${btnPrimary} inline-flex items-center gap-gutter-xs px-gutter-md py-1.5`}>
            <span aria-hidden="true">+</span><span>ADD</span>
          </button>
          <div className="relative" ref={menuRef}>
            <button
              type="button" aria-label="Account menu" aria-expanded={open} aria-controls="account-menu"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex items-center gap-gutter-xs p-gutter-xs border border-border bg-surface hover:border-primary transition-colors duration-hover-snap"
            >
              <span className="w-5 h-5 bg-surface-elevated border border-border flex items-center justify-center font-headline text-label-sm text-primary">
                {(email || '?').charAt(0).toUpperCase()}
              </span>
              <CaretDown size={12} aria-hidden="true" className="text-surface-secondary" />
            </button>
            {open && (
              <div id="account-menu" className="absolute right-0 mt-gutter-xs w-56 bg-surface-elevated border border-border p-gutter-sm z-40 animate-panel-enter">
                <p className="font-body text-body-sm text-surface-muted px-gutter-sm py-gutter-xs border-b border-divider truncate">{email || 'Signed in'}</p>
                <button
                  type="button" onClick={onSignOut}
                  className="w-full text-left font-label text-label-sm uppercase text-on-surface hover:text-danger px-gutter-sm py-gutter-sm mt-gutter-xs flex items-center gap-gutter-sm transition-colors duration-hover-snap"
                >
                  <SignOut size={16} aria-hidden="true" /> SIGN OUT
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <StageTabs counts={counts} active={stage} onSelect={onStage} />
    </header>
  );
}
