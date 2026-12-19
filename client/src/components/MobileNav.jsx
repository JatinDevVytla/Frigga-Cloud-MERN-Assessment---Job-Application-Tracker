import { Funnel, ListBullets, SignOut, X } from '@phosphor-icons/react';
import { CampusToggle, StageList } from './Filters.jsx';
import { useEscape } from '../hooks/useEscape.js';

export function BottomNav({ onAdd, onFilters, onSignOut }) {
  const item = 'flex flex-col items-center justify-center gap-1 text-surface-secondary transition-colors duration-hover-snap';
  return (
    <nav aria-label="Bottom navigation" className="lg:hidden fixed bottom-0 inset-x-0 h-16 bg-surface border-t border-divider z-30 grid grid-cols-4 items-center px-gutter-sm">
      <button type="button" onClick={() => window.scrollTo({ top: 0 })} className={`${item} text-primary`}>
        <ListBullets size={20} aria-hidden="true" /><span className="font-label text-label-xs uppercase">TRACKER</span>
      </button>
      <button type="button" onClick={onAdd} aria-label="Add application" className="flex items-center justify-center">
        <span className="w-10 h-10 bg-primary text-on-primary border border-primary flex items-center justify-center text-xl font-headline glow-primary">+</span>
      </button>
      <button type="button" onClick={onFilters} className={`${item} hover:text-primary`}>
        <Funnel size={20} aria-hidden="true" /><span className="font-label text-label-xs uppercase">STAGES</span>
      </button>
      <button type="button" onClick={onSignOut} className={`${item} hover:text-danger`}>
        <SignOut size={20} aria-hidden="true" /><span className="font-label text-label-xs uppercase">SIGN OUT</span>
      </button>
    </nav>
  );
}

export function FilterSheet({ counts, stage, mode, onStage, onMode, onClose }) {
  useEscape(onClose);
  return (
    <div className="lg:hidden fixed inset-0 bg-canvas/80 z-40 flex items-end" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label="Stage and campus filters" className="w-full bg-surface-elevated border-t border-border p-gutter-lg max-h-[80vh] overflow-y-auto flex flex-col gap-gutter-lg animate-panel-enter">
        <div className="flex items-center justify-between border-b border-divider pb-gutter-sm">
          <h2 className="font-headline text-headline-md uppercase text-on-surface">FILTERS</h2>
          <button type="button" onClick={onClose} aria-label="Close filters" className="w-8 h-8 inline-flex items-center justify-center border border-border text-surface-secondary hover:border-primary hover:text-primary">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div>
          <h3 className="font-label text-section-label uppercase text-surface-muted mb-gutter-sm">CAMPUS</h3>
          <CampusToggle value={mode} onChange={onMode} />
        </div>
        <div>
          <h3 className="font-label text-section-label uppercase text-surface-muted mb-gutter-sm">STAGE</h3>
          <StageList counts={counts} active={stage} onSelect={(v) => { onStage(v); onClose(); }} columns />
        </div>
      </div>
    </div>
  );
}
