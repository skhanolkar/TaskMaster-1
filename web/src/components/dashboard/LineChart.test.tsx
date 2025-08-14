import { render, screen } from '@testing-library/react';
import { LineChart } from './LineChart';

describe('LineChart', () => {
  it('renders line chart container', () => {
    render(
      <LineChart
        data={[
          { date: '2024-01-01', created: 1, completed: 0 },
          { date: '2024-01-02', created: 0, completed: 2 },
        ]}
        title="Recent activity"
      />,
    );
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });
});


