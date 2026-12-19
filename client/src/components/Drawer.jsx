import { X } from '@phosphor-icons/react';
import { useEscape } from '../hooks/useEscape.js';

// Slide-in panel on desktop, full-screen sheet on mobile.
export default function Drawer({ title, onClose, children }) {
  useEscape(onClose);
  return (
    <div
      className="fixed inset-0 bg-canvas/75 z-40 flex justify-end"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        role="dialog" aria-modal="true" aria-labelledby="drawer-title"
        className="w-full sm:max-w-[480px] h-full bg-surface-elevated sm:border-l border-border flex flex-col animate-panel-enter"
      >
        <header className="px-gutter-xl py-gutter-lg border-b border-divider flex items-center justify-between shrink-0">
          <h2 id="drawer-title" className="font-headline text-headline-md uppercase text-on-surface">{title}</h2>
          <button
            type="button" onClick={onClose} aria-label="Close panel"
            className="w-8 h-8 inline-flex items-center justify-center border border-border text-surface-secondary hover:border-primary hover:text-primary transition-colors duration-hover-snap"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-gutter-xl py-gutter-lg">{children}</div>
      </div>
    </div>
  );
}
