import { render, screen } from '@testing-library/react';
import { StatCard } from './StatCard';

describe('StatCard', () => {
  it('shows title and value', () => {
    render(<StatCard title="Open" value={5} />);
    expect(screen.getByText('Open')).toBeInTheDocument();
    expect(screen.getByLabelText('Open value')).toHaveTextContent('5');
  });
});


