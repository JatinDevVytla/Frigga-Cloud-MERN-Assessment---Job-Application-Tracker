import { STAGES } from '../constants.js';

// Read-only summary derived from GET /api/applications/stats. No extra endpoint needed.
export default function Summary({ counts }) {
  const c = counts || {};
  const total = Object.values(c).reduce((a, b) => a + b, 0);
  const offers = c.offer || 0;
  const rejected = c.rejected || 0;
  const max = Math.max(1, ...STAGES.map((s) => c[s.value] || 0));

  const tiles = [
    ['TOTAL TRACKED', total, 'text-on-surface'],
    ['IN PROGRESS', total - offers - rejected, 'text-on-surface'],
    ['OFFERS', offers, 'text-primary'],
    ['REJECTED', rejected, 'text-danger'],
  ];

  return (
    <aside aria-label="Pipeline summary" className="hidden lg:flex bg-surface border border-border p-gutter-lg flex-col gap-gutter-xl">
      <div>
        <h2 className="font-label text-section-label uppercase text-surface-muted mb-gutter-md">PIPELINE SUMMARY</h2>
        <div className="grid grid-cols-2 gap-gutter-md">
          {tiles.map(([label, value, tone]) => (
            <div key={label} className="bg-canvas border border-divider p-gutter-md">
              <span className="font-label text-label-xs uppercase text-surface-muted block mb-gutter-xs">{label}</span>
              <span className={`font-body text-headline-lg tabular-nums ${tone}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-divider pt-gutter-lg">
        <h3 className="font-label text-section-label uppercase text-surface-muted mb-gutter-md">STAGE BREAKDOWN</h3>
        <div className="flex flex-col gap-gutter-sm">
          {STAGES.map((s) => {
            const n = c[s.value] || 0;
            const bad = s.value === 'rejected';
            return (
              <div key={s.value} className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-xs uppercase text-surface-secondary">{s.label}</span>
                  <span className={`font-body text-label-xs tabular-nums ${bad ? 'text-danger' : s.value === 'offer' ? 'text-primary' : 'text-surface-secondary'}`}>{n}</span>
                </div>
                <div className="w-full h-1.5 bg-border">
                  <div className={`h-full ${bad ? 'bg-danger' : 'bg-primary'}`} style={{ width: `${Math.round((n / max) * 100)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
