import { render, screen } from '@testing-library/react';
import DashboardPage from './page';

jest.mock('@/providers/SessionProvider', () => ({ useSession: jest.fn() }));
jest.mock('next/navigation', () => ({ useRouter: () => ({ replace: jest.fn() }) }));
import { useSession } from '@/providers/SessionProvider';

describe('/dashboard guard', () => {
  it('does not render content when unauthenticated', () => {
    (useSession as jest.Mock).mockReturnValue({
      session: { userId: null },
      refresh: jest.fn(),
      signIn: jest.fn(),
      signOut: jest.fn(),
    });
    render(<DashboardPage />);
    expect(screen.queryByText(/Dashboard/)).toBeNull();
  });

  it('renders content when authenticated', () => {
    (useSession as jest.Mock).mockReturnValue({
      session: { userId: 'user_demo' },
      refresh: jest.fn(),
      signIn: jest.fn(),
      signOut: jest.fn(),
    });
    render(<DashboardPage />);
    expect(screen.getByText(/Dashboard/)).toBeInTheDocument();
  });
});


