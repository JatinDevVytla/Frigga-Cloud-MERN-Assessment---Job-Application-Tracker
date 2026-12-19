// Links from these sites show the job board, not the employer, so the logo would be wrong.
const JOB_BOARD_HOSTS = [
  'linkedin.com', 'naukri.com', 'indeed.com', 'glassdoor.com', 'foundit.in',
  'wellfound.com', 'internshala.com', 'unstop.com', 'instahyre.com', 'cutshort.io',
  'hirist.tech', 'dare2compete.com', 'greenhouse.io', 'lever.co', 'myworkdayjobs.com',
  'ashbyhq.com', 'smartrecruiters.com', 'workable.com', 'icims.com', 'bamboohr.com',
];

const DOMAIN_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;

// Returns a URL object for http(s) links only. Blocks javascript:, data:, file: and so on.
function parseHttpUrl(raw) {
  if (typeof raw !== 'string' || raw.length > 2048) return null;
  let url;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  return url.protocol === 'http:' || url.protocol === 'https:' ? url : null;
}

function cleanHost(host) {
  return host.toLowerCase().replace(/^www\./, '').replace(/^(careers|jobs|apply|work)\./, '');
}

function isJobBoardHost(host) {
  return JOB_BOARD_HOSTS.some((board) => host === board || host.endsWith(`.${board}`));
}

// Accepts "stripe.com" or "https://stripe.com/careers". Returns a bare hostname or null.
function normalizeDomain(input) {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;
  let host;
  try {
    host = new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`).hostname;
  } catch {
    return null;
  }
  host = cleanHost(host);
  return DOMAIN_RE.test(host) ? host : null;
}

// Pure string work. No network request is ever made to the pasted link.
function deriveCompanyDomain(jobUrl) {
  const url = parseHttpUrl(jobUrl);
  if (!url) return '';
  const host = cleanHost(url.hostname);
  if (!DOMAIN_RE.test(host) || isJobBoardHost(host)) return '';
  return host;
}

module.exports = { parseHttpUrl, normalizeDomain, deriveCompanyDomain, isJobBoardHost };
