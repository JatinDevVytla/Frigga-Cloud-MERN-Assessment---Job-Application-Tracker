import { useState } from 'react';
import { useEscape } from '../hooks/useEscape.js';
import { btnGhost } from './ui.jsx';

export default function DeleteDialog({ item, onCancel, onConfirm }) {
  const [busy, setBusy] = useState(false);
  useEscape(onCancel);

  async function confirm() {
    setBusy(true);
    try { await onConfirm(); } finally { setBusy(false); }
  }

  return (
    <div
      className="fixed inset-0 bg-canvas/75 z-50 flex items-center justify-center p-gutter-lg"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div role="alertdialog" aria-modal="true" aria-labelledby="delete-title" className="w-full max-w-[400px] bg-surface-elevated border border-border p-gutter-xl flex flex-col gap-gutter-lg animate-panel-enter">
        <div>
          <h2 id="delete-title" className="font-headline text-headline-md text-on-surface mb-gutter-xs break-words">
            Delete the {item.company} application?
          </h2>
          <p className="font-body text-body-sm text-surface-muted">This can&apos;t be undone.</p>
        </div>
        <div className="flex items-center justify-end gap-gutter-md">
          <button type="button" onClick={onCancel} className={`${btnGhost} px-gutter-lg py-gutter-sm`}>CANCEL</button>
          <button
            type="button" onClick={confirm} disabled={busy} autoFocus
            className="px-gutter-lg py-gutter-sm bg-surface-elevated border border-danger text-danger font-label text-label-sm uppercase hover:bg-danger hover:text-on-danger transition-colors duration-hover-snap glow-danger disabled:opacity-50"
          >
            {busy ? 'DELETING' : 'DELETE'}
          </button>
        </div>
      </div>
    </div>
  );
}
