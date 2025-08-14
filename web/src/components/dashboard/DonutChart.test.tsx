import { render, screen } from '@testing-library/react';
import { DonutChart } from './DonutChart';

describe('DonutChart', () => {
  it('renders donut chart and center percent', () => {
    render(<DonutChart percent={42} title="Completion" />);
    expect(screen.getByTestId('donut-chart')).toBeInTheDocument();
    expect(screen.getByText('42%')).toBeInTheDocument();
  });
});


