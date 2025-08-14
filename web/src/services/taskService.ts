import { createStorage, toVersionedKey } from '@/storage';
import { Task } from '@/domain/types';

const TASKS_KEY = toVersionedKey('tm_tasks');

export type ListScope = {
  userId: string;
  teamId?: string;
  from?: Date;
  to?: Date;
};

function isWithin(dateISO: string | null | undefined, from?: Date, to?: Date): boolean {
  if (!dateISO) return false;
  const t = new Date(dateISO).getTime();
  if (Number.isNaN(t)) return false;
  if (from && t < new Date(from).setHours(0, 0, 0, 0)) return false;
  if (to && t > new Date(to).setHours(23, 59, 59, 999)) return false;
  return true;
}

function loadAll(): Task[] {
  const storage = createStorage();
  return storage.read<Task[]>(TASKS_KEY) ?? [];
}

function saveAll(tasks: Task[]): void {
  const storage = createStorage();
  storage.write(TASKS_KEY, tasks);
}

export const taskService = {
  async listTasks(scope: ListScope): Promise<Task[]> {
    const all = loadAll();
    return all.filter((t) => {
      const userOk = t.userId === scope.userId;
      const teamOk = scope.teamId ? t.teamId === scope.teamId || t.userId === scope.userId : t.userId === scope.userId;
      const dateOk = !scope.from && !scope.to ? true : isWithin(t.createdAt, scope.from, scope.to) || isWithin(t.completedAt ?? undefined, scope.from, scope.to);
      return userOk || teamOk ? dateOk : false;
    });
  },

  async createTask(input: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    const tasks = loadAll();
    const id = `tsk_${Math.random().toString(36).slice(2, 10)}`;
    const createdAt = new Date().toISOString();
    const task: Task = { id, createdAt, ...input } as Task;
    tasks.push(task);
    saveAll(tasks);
    return task;
  },

  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    const tasks = loadAll();
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error('Task not found');
    const next = { ...tasks[idx], ...updates } as Task;
    tasks[idx] = next;
    saveAll(tasks);
    return next;
  },

  async deleteTask(id: string): Promise<void> {
    const tasks = loadAll();
    const next = tasks.filter((t) => t.id !== id);
    saveAll(next);
  },
};


