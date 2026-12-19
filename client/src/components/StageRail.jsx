import { RAIL_STAGES, stageLabel } from '../constants.js';

// Square pips: reached rounds are filled, the current round is larger and glowing.
// The pip is keyed on the stage so the pop animation replays whenever the stage changes.
export default function StageRail({ stage }) {
  if (stage === 'rejected') {
    return (
      <span className="inline-flex items-center px-gutter-sm py-0.5 bg-surface-elevated border border-danger rounded-tag font-label text-label-xs uppercase text-danger">
        REJECTED
      </span>
    );
  }

  const current = RAIL_STAGES.findIndex((s) => s.value === stage);
  const isOffer = stage === 'offer';
  return (
    <div className="flex items-center gap-gutter-sm" role="img" aria-label={`Stage: ${stageLabel(stage)}`}>
      <ol className="flex items-center gap-1 m-0 p-0 list-none">
        {RAIL_STAGES.map((s, i) => {
          let cls = 'w-2.5 h-2.5 bg-canvas border border-border';
          if (isOffer || i < current) cls = 'w-2.5 h-2.5 bg-primary border border-primary';
          else if (i === current) cls = 'w-3.5 h-3.5 bg-canvas border-2 border-primary glow-primary animate-pip-pop';
          return <li key={i === current ? `${s.value}-${stage}` : s.value} title={s.label} className={cls} />;
        })}
      </ol>
      {isOffer ? (
        <span className="inline-flex items-center px-gutter-sm py-0.5 bg-primary border border-primary rounded-tag font-label text-label-xs uppercase text-on-primary">
          OFFER
        </span>
      ) : (
        <span className="font-label text-label-xs uppercase text-cyan">{stageLabel(stage)}</span>
      )}
    </div>
  );
}
