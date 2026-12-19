import { useEffect, useState } from 'react';
import { logoUrl } from '../utils/domain.js';

const TONES = [
  ['bg-avatar-lime', 'text-primary'],
  ['bg-avatar-cyan', 'text-cyan'],
  ['bg-avatar-magenta', 'text-danger'],
  ['bg-avatar-violet', 'text-on-surface'],
  ['bg-avatar-amber', 'text-on-surface'],
  ['bg-avatar-emerald', 'text-primary'],
];
const hash = (text) => [...text].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) >>> 0, 7);

// Shows the company logo from its domain. If there is no domain, or the image fails to
// load, falls back to a tinted initial so every row is still recognisable.
export default function CompanyLogo({ domain, company }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [domain]);

  const name = (company || '').trim();
  if (!domain || failed) {
    const [bg, fg] = TONES[hash(name) % TONES.length];
    return (
      <div
        className={`w-12 h-12 shrink-0 ${bg} ${fg} border border-border flex items-center justify-center font-headline text-headline-md`}
        aria-hidden="true"
      >
        {name ? name.charAt(0).toUpperCase() : '?'}
      </div>
    );
  }
  return (
    <img
      className="w-12 h-12 shrink-0 object-contain bg-surface-elevated border border-border p-1.5"
      src={logoUrl(domain)}
      alt=""
      width="48"
      height="48"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
