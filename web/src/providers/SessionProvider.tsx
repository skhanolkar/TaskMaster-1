"use client";
import React from 'react';
import { sessionService, type Session } from '@/services/sessionService';

type SessionContextValue = {
  session: Session;
  refresh: () => void;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
};

const SessionContext = React.createContext<SessionContextValue | undefined>(undefined);

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = React.useState<Session>({ userId: null });

  React.useEffect(() => {
    setSession(sessionService.getSession());
  }, []);

  const value = React.useMemo<SessionContextValue>(
    () => ({
      session,
      refresh: () => setSession(sessionService.getSession()),
      signIn: (email: string, name?: string) => {
        const s = sessionService.signIn(email, name);
        setSession(s);
      },
      signOut: () => {
        sessionService.signOut();
        setSession({ userId: null });
      },
    }),
    [session],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export function useSession(): SessionContextValue {
  const ctx = React.useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}


