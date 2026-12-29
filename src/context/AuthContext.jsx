import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);
const SESSION_KEY = 'ws_portal_session';
const SESSION_TTL_SECONDS = 1800;

function readSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const now = Math.floor(Date.now() / 1000);
    if (!parsed?.exp || parsed.exp <= now || !['student', 'client', 'admin'].includes(parsed.role)) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readSession());
  const [authNotice, setAuthNotice] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(0);

  const persist = useCallback((nextSession) => {
    setSession(nextSession);
    try {
      if (nextSession) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      } else {
        sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!session) {
      setSecondsLeft(0);
      return;
    }
    const tick = () => {
      const current = readSession();
      if (!current) {
        setSession(null);
        setSecondsLeft(0);
        setAuthNotice('401 Unauthorized — Your session expired. Please sign in again.');
        return;
      }
      setSecondsLeft(Math.max(0, current.exp - Math.floor(Date.now() / 1000)));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [session]);

  const login = useCallback(
    ({ email, password }) => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail.includes('@') || password.length < 6) {
        return { ok: false, error: 'Enter a valid email and a password of at least 6 characters.' };
      }
      const now = Math.floor(Date.now() / 1000);
      const role = cleanEmail.startsWith('admin@') ? 'admin' : 'student';
      const name = cleanEmail
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

      persist({ sub: `usr_${Date.now()}`, name, email: cleanEmail, role, iat: now, exp: now + SESSION_TTL_SECONDS });
      setAuthNotice('');
      return { ok: true };
    },
    [persist]
  );

  const register = useCallback(
    ({ name, email, password, role = 'student' }) => {
      const cleanEmail = email.trim().toLowerCase();
      if (!name.trim()) return { ok: false, error: 'Please enter your full name.' };
      if (!cleanEmail.includes('@') || password.length < 6) {
        return { ok: false, error: 'Enter a valid email and a password of at least 6 characters.' };
      }
      const now = Math.floor(Date.now() / 1000);
      persist({
        sub: `usr_${Date.now()}`,
        name: name.trim(),
        email: cleanEmail,
        role: ['student', 'client'].includes(role) ? role : 'student',
        iat: now,
        exp: now + SESSION_TTL_SECONDS,
      });
      setAuthNotice('');
      return { ok: true };
    },
    [persist]
  );

  const logout = useCallback(() => {
    persist(null);
    setAuthNotice('');
  }, [persist]);

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: Boolean(session),
        secondsLeft,
        authNotice,
        setAuthNotice,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
