import { Task, Team, TeamMembership, User } from '@/domain/types';
import { createStorage, toVersionedKey } from '@/storage';

const USERS_KEY = toVersionedKey('tm_users');
const TEAMS_KEY = toVersionedKey('tm_teams');
const MEMBERS_KEY = toVersionedKey('tm_team_members');
const TASKS_KEY = toVersionedKey('tm_tasks');

function exists<T>(key: string): boolean {
  const storage = createStorage();
  return (storage.read<T>(key) ?? null) !== null;
}

export function ensureSeed(): void {
  const storage = createStorage();
  if (!exists<User[]>(USERS_KEY)) {
    const now = new Date();
    const users: User[] = [
      { id: 'user_demo', email: 'demo@example.com', name: 'Demo User', createdAt: now.toISOString() },
    ];
    storage.write(USERS_KEY, users);
  }
  if (!exists<Team[]>(TEAMS_KEY)) {
    const now = new Date();
    const teams: Team[] = [{ id: 'team_demo', name: 'Demo Team', createdAt: now.toISOString() }];
    storage.write(TEAMS_KEY, teams);
  }
  if (!exists<TeamMembership[]>(MEMBERS_KEY)) {
    const now = new Date();
    const memberships: TeamMembership[] = [
      { id: 'mem_demo', userId: 'user_demo', teamId: 'team_demo', role: 'admin', createdAt: now.toISOString() },
    ];
    storage.write(MEMBERS_KEY, memberships);
  }
  if (!exists<Task[]>(TASKS_KEY)) {
    const now = new Date();
    const base = now.getTime();
    const days = (n: number) => new Date(base - n * 24 * 60 * 60 * 1000).toISOString();
    const tasks: Task[] = [
      { id: 'tsk_1', userId: 'user_demo', teamId: 'team_demo', title: 'Set up project', priority: 'high', status: 'done', createdAt: days(10), completedAt: days(9), dueAt: null },
      { id: 'tsk_2', userId: 'user_demo', teamId: 'team_demo', title: 'Implement auth', priority: 'medium', status: 'open', createdAt: days(5), completedAt: null, dueAt: days(1) },
      { id: 'tsk_3', userId: 'user_demo', teamId: null, title: 'Write tests', priority: 'low', status: 'done', createdAt: days(3), completedAt: days(2), dueAt: null },
    ];
    storage.write(TASKS_KEY, tasks);
  }
}


