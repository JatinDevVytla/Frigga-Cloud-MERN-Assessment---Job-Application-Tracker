// Mirrors server/src/utils/domain.js so the logo preview works while typing.
// The server is still the authority and re-derives the domain on save.
const JOB_BOARD_HOSTS = [
  'linkedin.com', 'naukri.com', 'indeed.com', 'glassdoor.com', 'foundit.in',
  'wellfound.com', 'internshala.com', 'unstop.com', 'instahyre.com', 'cutshort.io',
  'hirist.tech', 'dare2compete.com', 'greenhouse.io', 'lever.co', 'myworkdayjobs.com',
  'ashbyhq.com', 'smartrecruiters.com', 'workable.com', 'icims.com', 'bamboohr.com',
];

const DOMAIN_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;

const cleanHost = (host) =>
  host.toLowerCase().replace(/^www\./, '').replace(/^(careers|jobs|apply|work)\./, '');

export function isJobBoard(host) {
  return JOB_BOARD_HOSTS.some((board) => host === board || host.endsWith(`.${board}`));
}

export function hostFromLink(link) {
  try {
    const url = new URL(String(link).trim());
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    const host = cleanHost(url.hostname);
    return DOMAIN_RE.test(host) ? host : '';
  } catch {
    return '';
  }
}

export function normalizeDomain(input) {
  const trimmed = String(input ?? '').trim();
  if (!trimmed) return '';
  try {
    const host = cleanHost(new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`).hostname);
    return DOMAIN_RE.test(host) ? host : '';
  } catch {
    return '';
  }
}

// The domain whose logo should be shown for what the user has typed so far.
export function previewDomain(link, manualDomain) {
  const manual = normalizeDomain(manualDomain);
  if (manual) return manual;
  const host = hostFromLink(link);
  return host && !isJobBoard(host) ? host : '';
}

// Only http(s) links are ever used as an href. Defence in depth: the server also validates.
export function safeHref(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : '#';
  } catch {
    return '#';
  }
}

export function linkLabel(url) {
  try {
    const { hostname, pathname } = new URL(url);
    const path = pathname === '/' ? '' : pathname;
    const label = `${hostname.replace(/^www\./, '')}${path}`;
    return label.length > 48 ? `${label.slice(0, 47)}…` : label;
  } catch {
    return url;
  }
}

// Change this one function to switch logo providers.
export const logoUrl = (domain) =>
  `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
