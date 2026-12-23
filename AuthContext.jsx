import { createContext, useContext, useEffect, useState } from 'react';
import { api, setAccessToken } from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  useEffect(() => { setChecking(false); }, []);
  async function authenticate(path, payload) {
    const { data } = await api.post(`/auth/${path}`, payload);
    setAccessToken(data.token); setUser(data.user); return data.user;
  }
  async function login(payload) { return authenticate('login', payload); }
  async function signup(payload) { return authenticate('signup', payload); }
  function logout() { setAccessToken(null); setUser(null); }
  return <AuthContext.Provider value={{ user, checking, login, signup, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('useAuth must be used inside AuthProvider'); return value; }
