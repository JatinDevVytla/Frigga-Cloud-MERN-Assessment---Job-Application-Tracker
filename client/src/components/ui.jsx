// Shared class strings so every control looks identical across screens.
export const inputCls =
  'w-full bg-canvas text-on-surface font-body text-body-md px-gutter-md py-gutter-sm border border-border rounded-none placeholder:text-surface-muted';
export const labelCls = 'font-label text-section-label uppercase text-surface-secondary';
export const btnPrimary =
  'bg-primary text-on-primary font-label text-label-sm uppercase border border-primary rounded-none transition-colors duration-hover-snap hover:bg-primary-hover active:bg-primary-pressed disabled:bg-surface-elevated disabled:text-surface-disabled disabled:border-border disabled:shadow-none';
export const btnGhost =
  'border border-border font-label text-label-sm uppercase text-surface-secondary transition-colors duration-hover-snap hover:border-primary hover:text-on-surface disabled:text-surface-disabled disabled:hover:border-border';

export function ErrorBox({ children, list }) {
  return (
    <div role="alert" className="bg-surface-elevated border border-danger p-gutter-md flex items-start gap-gutter-sm glow-danger">
      <span className="text-danger font-headline shrink-0" aria-hidden="true">!</span>
      {list ? (
        <ul className="font-body text-body-sm text-on-surface flex flex-col gap-1">
          {list.map((m) => <li key={m}>{m}</li>)}
        </ul>
      ) : (
        <p className="font-body text-body-sm text-on-surface">{children}</p>
      )}
    </div>
  );
}
