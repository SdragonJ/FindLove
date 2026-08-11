import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { login as loginApi, signup as signupApi } from '../api/auth';
import { storageDelete, storageGet, storageSet } from '../storage/authStorage';
import { AuthUser, SignupPayload } from '../types';

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  login: (loginId: string, password: string) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (patch: Partial<AuthUser>) => Promise<void>;
};

const STORAGE_KEY = 'findlove.auth';
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await storageGet(STORAGE_KEY);
        if (raw) {
          setUser(JSON.parse(raw) as AuthUser);
        }
      } catch {
        // ignore corrupt storage
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = async (next: AuthUser | null) => {
    setUser(next);
    if (next) {
      await storageSet(STORAGE_KEY, JSON.stringify(next));
    } else {
      await storageDelete(STORAGE_KEY);
    }
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      async login(loginId, password) {
        const result = await loginApi(loginId, password);
        await persist(result);
      },
      async signup(payload) {
        const result = await signupApi(payload);
        await persist(result);
      },
      async logout() {
        await persist(null);
      },
      async updateUser(patch) {
        if (!user) return;
        await persist({ ...user, ...patch });
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
