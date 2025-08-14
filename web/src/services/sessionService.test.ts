import { sessionService } from './sessionService';

describe('sessionService', () => {
  it('returns null user when no session', () => {
    const s = sessionService.getSession();
    expect(s.userId).toBeNull();
  });

  it('signs in and signs out', () => {
    const s1 = sessionService.signIn('demo@example.com', 'Demo');
    expect(s1.userId).toContain('user_');
    const s2 = sessionService.getSession();
    expect(s2.userId).toEqual(s1.userId);
    sessionService.signOut();
    const s3 = sessionService.getSession();
    expect(s3.userId).toBeNull();
  });
});


