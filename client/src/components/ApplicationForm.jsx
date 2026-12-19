import { useState } from 'react';
import CompanyLogo from './CompanyLogo.jsx';
import { ErrorBox, btnGhost, btnPrimary, inputCls, labelCls } from './ui.jsx';
import { MODES, STAGES } from '../constants.js';
import { hostFromLink, isJobBoard, normalizeDomain, previewDomain } from '../utils/domain.js';

const today = () => new Date().toISOString().slice(0, 10);
const EMPTY = { jobUrl: '', company: '', companyDomain: '', mode: 'off_campus', stage: 'applied', appliedOn: today(), notes: '' };

// Only keep the website field filled when the user set it by hand, so editing the link
// later still updates the logo automatically.
function fromItem(item) {
  const auto = previewDomain(item.jobUrl, '');
  return {
    jobUrl: item.jobUrl,
    company: item.company,
    companyDomain: item.companyDomain && item.companyDomain !== auto ? item.companyDomain : '',
    mode: item.mode,
    stage: item.stage,
    appliedOn: item.appliedOn.slice(0, 10),
    notes: item.notes || '',
  };
}

const errorList = (err) => (err.details?.length ? err.details : [err.message]);

// layout "panel": single column inside the slide-in drawer.
// layout "inline": two columns, used when editing a row in place.
export default function ApplicationForm({ initial, onSubmit, onCancel, submitLabel, layout = 'panel', idPrefix = 'new' }) {
  const [form, setForm] = useState(() => (initial ? fromItem(initial) : EMPTY));
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const domain = previewDomain(form.jobUrl, form.companyDomain);
  const host = hostFromLink(form.jobUrl);
  const needsDomain = Boolean(host && isJobBoard(host) && !normalizeDomain(form.companyDomain));
  const id = (name) => `${idPrefix}-${name}`;
  const wide = layout === 'inline' ? 'md:col-span-2' : '';

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setErrors([]);
    try {
      await onSubmit(form);
    } catch (err) {
      setErrors(errorList(err));
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={layout === 'inline' ? 'grid grid-cols-1 md:grid-cols-2 gap-gutter-lg' : 'flex flex-col gap-gutter-lg'}
    >
      <div className={`flex flex-col gap-gutter-sm ${wide}`}>
        <label className="flex flex-col gap-gutter-xs" htmlFor={id('jobUrl')}>
          <span className={labelCls}>JOB DESCRIPTION LINK *</span>
        </label>
        <input
          id={id('jobUrl')} type="url" required maxLength={2048} placeholder="https://"
          value={form.jobUrl} onChange={set('jobUrl')} className={inputCls}
        />
        {needsDomain ? (
          <div className="bg-surface border border-danger p-gutter-md flex items-start gap-gutter-sm glow-danger">
            <span className="text-danger font-headline shrink-0" aria-hidden="true">!</span>
            <p className="font-body text-body-sm text-on-surface">
              This link is from a job board, so its logo would be wrong. Add the company website below.
            </p>
          </div>
        ) : (
          <div className="bg-surface border border-border p-gutter-md flex items-center gap-gutter-md">
            <CompanyLogo domain={domain} company={form.company} />
            <p className="font-body text-body-sm text-surface-secondary break-all">
              {domain ? `LOGO FOR ${domain}` : 'Paste the job link and the company logo appears here.'}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor={id('company')} className={labelCls}>COMPANY *</label>
        <input id={id('company')} required maxLength={100} placeholder="Stripe" value={form.company} onChange={set('company')} className={inputCls} />
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor={id('companyDomain')} className={labelCls}>COMPANY WEBSITE <span className="text-surface-muted normal-case tracking-normal">(optional)</span></label>
        <input id={id('companyDomain')} maxLength={253} placeholder="stripe.com" value={form.companyDomain} onChange={set('companyDomain')} className={inputCls} />
      </div>

      <fieldset className="flex flex-col gap-gutter-xs border-0 p-0 m-0 min-w-0">
        <legend className={`${labelCls} mb-gutter-xs`}>CAMPUS TYPE</legend>
        <div className="grid grid-cols-2 gap-gutter-md">
          {MODES.map((m) => {
            const on = form.mode === m.value;
            return (
              <label
                key={m.value}
                className={`bg-canvas border p-gutter-md flex items-center justify-between cursor-pointer transition-colors duration-hover-snap focus-within:outline focus-within:outline-2 focus-within:outline-primary focus-within:outline-offset-2 ${on ? 'border-primary' : 'border-border hover:border-primary'}`}
              >
                <span className={`font-label text-label-sm uppercase ${on ? 'text-on-surface' : 'text-surface-secondary'}`}>{m.label}</span>
                <input type="radio" name={id('mode')} value={m.value} checked={on} onChange={set('mode')} className="sr-only" />
                <span className={`w-2.5 h-2.5 block ${on ? 'bg-primary' : 'border border-border'}`} aria-hidden="true" />
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor={id('stage')} className={labelCls}>STAGE</label>
          <select id={id('stage')} value={form.stage} onChange={set('stage')} className={`${inputCls} px-gutter-sm`}>
            {STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor={id('appliedOn')} className={labelCls}>APPLIED ON</label>
          <input id={id('appliedOn')} type="date" required value={form.appliedOn} onChange={set('appliedOn')} className={`${inputCls} px-gutter-sm`} />
        </div>
      </div>

      <div className={`flex flex-col gap-gutter-xs ${wide}`}>
        <div className="flex items-center justify-between">
          <label htmlFor={id('notes')} className={labelCls}>NOTES <span className="text-surface-muted normal-case tracking-normal">(optional)</span></label>
          <span className="font-body text-label-xs text-surface-muted tabular-nums">{form.notes.length} / 1000</span>
        </div>
        <textarea
          id={id('notes')} rows={3} maxLength={1000} placeholder="Recruiter contact, prep links, anything useful..."
          value={form.notes} onChange={set('notes')} className={inputCls}
        />
      </div>

      {errors.length > 0 && <div className={wide}><ErrorBox list={errors} /></div>}

      <div className={`flex flex-col gap-gutter-sm pt-gutter-sm ${layout === 'inline' ? 'md:col-span-2 md:flex-row-reverse md:justify-start' : ''}`}>
        <button type="submit" disabled={saving} className={`${btnPrimary} py-gutter-md px-gutter-lg glow-primary ${layout === 'inline' ? 'md:w-auto' : 'w-full'}`}>
          {saving ? 'SAVING' : submitLabel}
        </button>
        <button type="button" onClick={onCancel} className={`${btnGhost} py-gutter-sm px-gutter-lg ${layout === 'inline' ? 'md:w-auto' : 'w-full'}`}>
          CANCEL
        </button>
      </div>
    </form>
  );
}
