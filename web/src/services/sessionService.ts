import { createStorage, toVersionedKey } from '@/storage';

export type Session = { userId: string | null; teamId?: string | null };

const SESSION_KEY = toVersionedKey('tm_session');

export const sessionService = {
  getSession(): Session {
    const storage = createStorage();
    return storage.read<Session>(SESSION_KEY) ?? { userId: null };
  },
  signIn(email: string, name?: string): Session {
    // Minimal mock sign-in: create a deterministic user id from email.
    const storage = createStorage();
    const userId = `user_${Buffer.from(email).toString('base64url')}`;
    const session: Session = { userId };
    storage.write(SESSION_KEY, session);
    return session;
  },
  signOut(): void {
    const storage = createStorage();
    storage.clear(SESSION_KEY);
  },
};


