import { render, screen } from '@testing-library/react';
import { Legend } from './Legend';

describe('Legend', () => {
  it('renders legend items', () => {
    render(<Legend />);
    expect(screen.getByRole('list', { name: /status legend/i })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBe(3);
  });
});


