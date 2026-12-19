// timeZone UTC because the date was stored as midnight UTC. Local time could show the day before.
export const formatDate = (iso) =>
  new Date(iso)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .toUpperCase();

// Short hostname for the job link label, e.g. "careers.stripe.com".
export function hostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
