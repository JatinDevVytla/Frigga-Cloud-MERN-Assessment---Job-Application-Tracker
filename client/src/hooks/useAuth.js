import { useCallback, useEffect, useState } from 'react';
import { api, emailStore, tokenStore } from '../services/api.js';

export function useAuth() {
  const [token, setToken] = useState(() => tokenStore.get());
  const [email, setEmail] = useState(() => emailStore.get());
  const [expired, setExpired] = useState(false);

  // Fired by the API client when the server rejects the token (expired or invalid).
  useEffect(() => {
    const onLogout = () => { setToken(null); setEmail(''); setExpired(true); };
    window.addEventListener('auth:logout', onLogout);
    return () => window.removeEventListener('auth:logout', onLogout);
  }, []);

  const finish = useCallback((data) => {
    tokenStore.set(data.token);
    emailStore.set(data.user?.email || '');
    setToken(data.token);
    setEmail(data.user?.email || '');
    setExpired(false);
  }, []);

  const login = useCallback(async (e, password) => finish(await api.login(e, password)), [finish]);
  const register = useCallback(async (e, password) => finish(await api.register(e, password)), [finish]);
  const logout = useCallback(() => {
    tokenStore.clear();
    emailStore.clear();
    setToken(null);
    setEmail('');
    setExpired(false);
  }, []);

  return { isAuthenticated: Boolean(token), email, expired, login, register, logout };
}
