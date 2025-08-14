import { taskService } from './taskService';
import { ensureSeed } from './seed';
import { toVersionedKey } from '@/storage';

describe('taskService', () => {
  beforeEach(() => {
    // reset storage by clearing known keys in localStorage if available
    if (typeof window !== 'undefined') {
      const ls = window.localStorage;
      [
        'tm_users',
        'tm_teams',
        'tm_team_members',
        'tm_tasks',
        'tm_session',
      ].forEach((k) => ls.removeItem(toVersionedKey(k)));
    }
    ensureSeed();
  });

  it('lists seeded tasks for the demo user', async () => {
    const tasks = await taskService.listTasks({ userId: 'user_demo' });
    expect(tasks.length).toBeGreaterThan(0);
  });

  it('creates, updates, and deletes a task', async () => {
    const created = await taskService.createTask({
      userId: 'user_demo',
      teamId: 'team_demo',
      title: 'New Task',
      description: 'desc',
      priority: 'medium',
      status: 'open',
      completedAt: null,
      dueAt: null,
    });
    expect(created.id).toMatch(/^tsk_/);

    const updated = await taskService.updateTask(created.id, { status: 'done', completedAt: new Date().toISOString() });
    expect(updated.status).toBe('done');

    await taskService.deleteTask(created.id);
    const list = await taskService.listTasks({ userId: 'user_demo' });
    expect(list.find((t) => t.id === created.id)).toBeUndefined();
  });
});


