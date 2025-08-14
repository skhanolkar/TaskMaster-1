import { render, screen } from '@testing-library/react';
import { DashboardCard } from './DashboardCard';

describe('DashboardCard', () => {
  it('renders children and applies region role', () => {
    render(<DashboardCard>Content</DashboardCard>);
    const region = screen.getByRole('region');
    expect(region).toBeInTheDocument();
    expect(region).toHaveTextContent('Content');
  });
});


