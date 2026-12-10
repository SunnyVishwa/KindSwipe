import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { DemoUser, Role } from '@/types';

interface AppState {
  user: DemoUser | null;
  signIn: (role: Role, details?: { name?: string; email?: string }) => void;
  signOut: () => void;
}

const AppContext = createContext<AppState | null>(null);

// Demo display profiles. No credentials are stored or checked anywhere —
// signIn only records which demo experience was unlocked.
const DEMO_PROFILES: Record<Role, DemoUser> = {
  beneficiary: {
    name: 'Amara Osei',
    email: 'amara@kindswipe.demo',
    role: 'beneficiary',
  },
  donor: {
    name: 'Daniel Reyes',
    email: 'daniel@kindswipe.demo',
    role: 'donor',
  },
  admin: {
    name: 'Priya Nair',
    email: 'priya@kindswipe.demo',
    role: 'admin',
  },
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);

  const signIn = useCallback((role: Role, details?: { name?: string; email?: string }) => {
    const profile = DEMO_PROFILES[role];
    setUser({
      name: details?.name?.trim() || profile.name,
      email: details?.email?.trim() || profile.email,
      role,
    });
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, signIn, signOut }), [user, signIn, signOut]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
