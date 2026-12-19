const { STAGES, MODES } = require('../constants');
const { parseHttpUrl, normalizeDomain, deriveCompanyDomain } = require('./domain');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

function cleanString(value, { min = 0, max }) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length >= min && trimmed.length <= max ? trimmed : null;
}

// Type checks matter: {"email": {"$ne": null}} must be rejected before it reaches a query.
function validateCredentials(body, { checkStrength = false } = {}) {
  const errors = [];
  if (!isObject(body)) return { errors: ['Request body must be a JSON object'] };
  const { email, password } = body;
  if (typeof email !== 'string' || typeof password !== 'string') {
    return { errors: ['email and password must be text'] };
  }
  const cleanEmail = email.trim().toLowerCase();
  if (checkStrength) {
    if (cleanEmail.length > 254 || !EMAIL_RE.test(cleanEmail)) errors.push('Enter a valid email address');
    // bcrypt ignores bytes after 72, so longer passwords add no security.
    if (password.length < 8 || password.length > 72) errors.push('Password must be 8 to 72 characters');
  } else if (!cleanEmail || !password || cleanEmail.length > 254 || password.length > 200) {
    errors.push('email and password are required');
  }
  return { errors, value: { email: cleanEmail, password } };
}

// Builds an allow-listed object. Anything not named here (such as "user") is dropped.
function validateApplication(body, { partial = false } = {}) {
  const errors = [];
  const value = {};
  if (!isObject(body)) return { errors: ['Request body must be a JSON object'], value };
  const present = (key) => body[key] !== undefined;

  if (!partial || present('company')) {
    const company = cleanString(body.company, { min: 1, max: 100 });
    if (company === null) errors.push('company is required (1 to 100 characters)');
    else value.company = company;
  }

  if (!partial || present('jobUrl')) {
    const url = parseHttpUrl(body.jobUrl);
    if (!url) errors.push('jobUrl must be a valid http or https link');
    else value.jobUrl = url.toString();
  }

  if (!partial || present('mode')) {
    if (!MODES.includes(body.mode)) errors.push(`mode must be one of: ${MODES.join(', ')}`);
    else value.mode = body.mode;
  }

  if (present('stage')) {
    if (!STAGES.includes(body.stage)) errors.push(`stage must be one of: ${STAGES.join(', ')}`);
    else value.stage = body.stage;
  }

  if (present('appliedOn')) {
    const date = typeof body.appliedOn === 'string' ? new Date(body.appliedOn) : null;
    if (!date || Number.isNaN(date.getTime())) errors.push('appliedOn must be a valid date');
    else value.appliedOn = date;
  }

  if (present('notes')) {
    const notes = cleanString(body.notes, { max: 1000 });
    if (notes === null) errors.push('notes must be text up to 1000 characters');
    else value.notes = notes;
  }

  if (present('companyDomain') || value.jobUrl !== undefined) {
    const raw = body.companyDomain;
    if (raw === undefined || raw === null || raw === '') {
      value.companyDomain = value.jobUrl ? deriveCompanyDomain(value.jobUrl) : '';
    } else {
      const domain = normalizeDomain(raw);
      if (!domain) errors.push('companyDomain must be a valid domain such as stripe.com');
      else value.companyDomain = domain;
    }
  }

  return { errors, value };
}

module.exports = { validateCredentials, validateApplication };
