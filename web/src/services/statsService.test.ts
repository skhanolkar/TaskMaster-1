import { statsService } from './statsService';
import { Task } from '@/domain/types';

function makeTask(partial: Partial<Task>): Task {
  return {
    id: 't',
    userId: 'u',
    teamId: null,
    title: 'x',
    priority: 'low',
    status: 'open',
    createdAt: new Date().toISOString(),
    completedAt: null,
    dueAt: null,
    ...partial,
  };
}

describe('statsService', () => {
  const now = new Date('2024-01-15T12:00:00.000Z');

  it('computes line series for created and completed in window', () => {
    const tasks: Task[] = [
      makeTask({ createdAt: '2024-01-10T10:00:00.000Z' }),
      makeTask({ createdAt: '2024-01-10T11:00:00.000Z', completedAt: '2024-01-12T09:00:00.000Z', status: 'done' }),
      makeTask({ createdAt: '2024-01-14T08:00:00.000Z', completedAt: '2024-01-14T18:00:00.000Z', status: 'done' }),
    ];
    const series = statsService.computeLineSeries(tasks, 7, now);
    const createdOn10 = series.created.find((d) => d.date === '2024-01-09')?.count ?? 0; // window is 7 days including 15 -> starts 2024-01-09
    expect(createdOn10).toBe(0);
    const createdOn14 = series.created.find((d) => d.date === '2024-01-14')?.count ?? 0;
    expect(createdOn14).toBe(1);
    const completedOn14 = series.completed.find((d) => d.date === '2024-01-14')?.count ?? 0;
    expect(completedOn14).toBe(1);
  });

  it('computes donut completion percent', () => {
    const tasks: Task[] = [
      makeTask({ createdAt: '2024-01-12T10:00:00.000Z', completedAt: '2024-01-13T10:00:00.000Z', status: 'done' }),
      makeTask({ createdAt: '2024-01-13T10:00:00.000Z' }),
    ];
    const donut = statsService.computeCompletionDonut(tasks, 7, now);
    expect(donut.total).toBe(2);
    expect(donut.completed).toBe(1);
    expect(donut.percent).toBe(50);
  });

  it('computes stat cards including overdue and WoW delta', () => {
    const tasks: Task[] = [
      makeTask({ status: 'open', createdAt: '2024-01-10T10:00:00.000Z', dueAt: '2024-01-10T12:00:00.000Z' }), // overdue
      makeTask({ status: 'done', createdAt: '2024-01-13T10:00:00.000Z', completedAt: '2024-01-14T12:00:00.000Z' }),
      makeTask({ status: 'done', createdAt: '2024-01-06T10:00:00.000Z', completedAt: '2024-01-08T12:00:00.000Z' }),
    ];
    const s = statsService.computeStatCards(tasks, now);
    expect(s.open).toBe(1);
    expect(s.completed7).toBe(1);
    expect(s.overdue).toBe(1);
    expect(typeof s.deltaWoW).toBe('number');
  });
});


