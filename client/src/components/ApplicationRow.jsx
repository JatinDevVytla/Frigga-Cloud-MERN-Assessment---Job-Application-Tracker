import { ArrowUpRight, PencilSimple, Trash } from '@phosphor-icons/react';
import CompanyLogo from './CompanyLogo.jsx';
import StageRail from './StageRail.jsx';
import { STAGES, modeLabel } from '../constants.js';
import { safeHref } from '../utils/domain.js';
import { formatDate, hostLabel } from '../utils/format.js';

export default function ApplicationRow({ item, onStageChange, onEdit, onDelete }) {
  return (
    <article className="bg-surface border border-divider p-gutter-lg transition-colors duration-hover-snap hover:border-primary flex flex-col gap-gutter-md">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-lg">
        <div className="flex items-start gap-gutter-md min-w-0">
          <CompanyLogo domain={item.companyDomain} company={item.company} />
          <div className="min-w-0 flex flex-col gap-1">
            <h2 className="font-headline text-headline-sm text-on-surface truncate">{item.company}</h2>
            <a
              href={safeHref(item.jobUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-body-sm text-cyan hover:underline w-fit max-w-full"
            >
              <span className="truncate">{hostLabel(item.jobUrl)}</span>
              <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
            </a>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-0.5">
              <span className="px-gutter-xs py-0.5 bg-surface-elevated border border-border rounded-tag font-label text-label-xs uppercase text-surface-secondary">
                {modeLabel(item.mode)}
              </span>
              <span className="font-body text-label-xs uppercase text-surface-muted tabular-nums">
                APPLIED {formatDate(item.appliedOn)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm md:shrink-0">
          <label className="sr-only" htmlFor={`stage-${item.id}`}>Stage for {item.company}</label>
          <select
            id={`stage-${item.id}`}
            value={item.stage}
            onChange={(e) => onStageChange(item.id, e.target.value)}
            className="bg-canvas text-on-surface font-body text-label-xs py-1 px-gutter-sm border border-border rounded-none max-md:flex-1"
          >
            {STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <button
            type="button"
            onClick={() => onEdit(item.id)}
            className="inline-flex items-center gap-1 px-gutter-sm py-1 border border-border font-label text-label-xs uppercase text-surface-secondary hover:border-primary hover:text-primary transition-colors duration-hover-snap"
          >
            <PencilSimple size={14} aria-hidden="true" /> EDIT
          </button>
          <button
            type="button"
            onClick={() => onDelete(item)}
            className="inline-flex items-center gap-1 px-gutter-sm py-1 border border-border font-label text-label-xs uppercase text-surface-secondary hover:border-danger hover:text-danger transition-colors duration-hover-snap"
          >
            <Trash size={14} aria-hidden="true" /> DELETE
          </button>
        </div>
      </div>

      {item.notes && (
        <p className="font-body text-body-sm text-surface-secondary line-clamp-2 md:pl-[60px]">{item.notes}</p>
      )}

      <div className="md:pl-[60px] pt-gutter-sm border-t border-divider/60">
        <StageRail stage={item.stage} />
      </div>
    </article>
  );
}
