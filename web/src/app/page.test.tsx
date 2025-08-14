import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home page', () => {
  it('renders without crashing and shows main content', () => {
    render(<Home />);
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
  });
});


