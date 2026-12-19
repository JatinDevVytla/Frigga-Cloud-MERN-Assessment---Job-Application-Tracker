const TOKEN_KEY = 'jobtracker.token';

// Storage can throw (private mode, blocked cookies), so every access is guarded.
export const tokenStore = {
  get() {
    try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
  },
  set(token) {
    try { localStorage.setItem(TOKEN_KEY, token); } catch { /* ignore */ }
  },
  clear() {
    try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
  },
};

const EMAIL_KEY = 'jobtracker.email';

// The email is only used to label the account menu. It is not a credential.
export const emailStore = {
  get() {
    try { return localStorage.getItem(EMAIL_KEY) || ''; } catch { return ''; }
  },
  set(email) {
    try { localStorage.setItem(EMAIL_KEY, email); } catch { /* ignore */ }
  },
  clear() {
    try { localStorage.removeItem(EMAIL_KEY); } catch { /* ignore */ }
  },
};

async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = tokenStore.get();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  if (res.status === 204) return null;
  let data = null;
  try { data = await res.json(); } catch { /* non-JSON error page */ }

  if (!res.ok) {
    // An expired or invalid session sends the user back to the login screen.
    if (res.status === 401 && token) {
      tokenStore.clear();
      emailStore.clear();
      window.dispatchEvent(new Event('auth:logout'));
    }
    const error = new Error(data?.error?.message || `Request failed (${res.status})`);
    error.status = res.status;
    error.details = data?.error?.details;
    throw error;
  }
  return data;
}

export const api = {
  register: (email, password) => request('/auth/register', { method: 'POST', body: { email, password } }),
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  listApplications: (params, signal) => request(`/applications?${new URLSearchParams(params)}`, { signal }),
  stats: (signal) => request('/applications/stats', { signal }),
  createApplication: (body) => request('/applications', { method: 'POST', body }),
  updateApplication: (id, body) => request(`/applications/${id}`, { method: 'PATCH', body }),
  deleteApplication: (id) => request(`/applications/${id}`, { method: 'DELETE' }),
};

export function formatError(err) {
  return err.details?.length ? err.details.join('. ') : err.message;
}
