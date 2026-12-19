import { STAGES } from '../constants.js';

const CAMPUS = [
  { value: '', label: 'ALL' },
  { value: 'on_campus', label: 'ON' },
  { value: 'off_campus', label: 'OFF' },
];

export function CampusToggle({ value, onChange }) {
  return (
    <div role="group" aria-label="Campus filter" className="grid grid-cols-3 border border-border bg-surface">
      {CAMPUS.map((c) => {
        const on = value === c.value;
        return (
          <button
            key={c.label} type="button" aria-pressed={on} onClick={() => onChange(c.value)}
            className={`py-gutter-xs px-1 font-label text-label-xs uppercase border transition-colors duration-hover-snap ${on ? 'border-primary bg-surface-elevated text-on-surface' : 'border-transparent text-surface-secondary hover:text-on-surface'}`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}

const countTone = (value, active) =>
  active ? 'text-primary' : value === 'offer' ? 'text-primary' : value === 'rejected' ? 'text-danger' : 'text-surface-muted';

// Vertical stage list with counts. Clicking the active stage clears it.
export function StageList({ counts, active, onSelect, columns = false }) {
  const total = counts ? Object.values(counts).reduce((a, b) => a + b, 0) : 0;
  const items = [{ value: '', label: 'ALL', count: total }, ...STAGES.map((s) => ({ value: s.value, label: s.label.toUpperCase(), count: counts ? counts[s.value] : 0 }))];
  return (
    <ul className={columns ? 'grid grid-cols-2 gap-gutter-xs' : 'flex flex-col gap-0.5'}>
      {items.map((s) => {
        const on = active === s.value;
        return (
          <li key={s.label}>
            <button
              type="button" aria-pressed={on}
              onClick={() => onSelect(on && s.value !== '' ? '' : s.value)}
              className={`w-full flex items-center justify-between py-1.5 px-gutter-sm font-label text-label-md border-l-[3px] transition-colors duration-hover-snap ${on ? 'border-l-primary text-on-surface bg-surface' : 'border-l-transparent text-surface-secondary hover:text-on-surface'}`}
            >
              <span>{s.label}</span>
              <span className={`font-body text-body-sm tabular-nums ${countTone(s.value, on)}`}>{s.count}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

// Horizontal tab strip, used under the top bar on small screens.
export function StageTabs({ counts, active, onSelect }) {
  const items = [{ value: '', label: 'ALL' }, ...STAGES.map((s) => ({ value: s.value, label: s.value === 'hr' ? 'HR' : s.label.toUpperCase() }))];
  return (
    <nav aria-label="Stage tabs" className="border-t border-divider bg-canvas overflow-x-auto no-scrollbar lg:hidden">
      <div className="flex items-center px-gutter-lg gap-gutter-lg whitespace-nowrap">
        {items.map((s) => {
          const on = active === s.value;
          const count = s.value === '' ? (counts ? Object.values(counts).reduce((a, b) => a + b, 0) : 0) : counts?.[s.value] ?? 0;
          return (
            <button
              key={s.label} type="button" aria-pressed={on} onClick={() => onSelect(s.value)}
              className={`py-gutter-md font-label text-label-xs uppercase border-b-2 transition-colors duration-hover-snap ${on ? 'border-primary text-on-surface' : 'border-transparent text-surface-secondary hover:text-on-surface'}`}
            >
              {s.label} <span className="font-body text-surface-muted tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
