import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const isAbort = (err) => err.name === 'AbortError';

export function useApplications(query) {
  const [data, setData] = useState({ items: [], total: 0, limit: 20 });
  const [counts, setCounts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // Fetch the list. The previous request is aborted when filters change so a slow,
  // stale response can never overwrite a newer one.
  useEffect(() => {
    const controller = new AbortController();
    const params = {};
    Object.entries(query).forEach(([key, value]) => {
      if (value !== '' && value != null) params[key] = value;
    });
    setLoading(true);
    setError('');
    api.listApplications(params, controller.signal)
      .then((res) => setData({ items: res.items, total: res.total, limit: res.limit }))
      .catch((err) => { if (!isAbort(err)) setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [query, reloadKey]);

  useEffect(() => {
    const controller = new AbortController();
    api.stats(controller.signal)
      .then((res) => setCounts(res.counts))
      .catch(() => { /* the list shows its own error */ });
    return () => controller.abort();
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  const create = useCallback(async (payload) => {
    await api.createApplication(payload);
    reload();
  }, [reload]);

  const update = useCallback(async (id, payload) => {
    await api.updateApplication(id, payload);
    reload();
  }, [reload]);

  const remove = useCallback(async (id) => {
    await api.deleteApplication(id);
    reload();
  }, [reload]);

  return { ...data, counts, loading, error, reload, create, update, remove };
}
