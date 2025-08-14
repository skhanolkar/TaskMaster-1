export type Id = string;

export interface User {
  id: Id;
  email: string;
  name: string;
  createdAt: string; // ISO
}

export interface Team {
  id: Id;
  name: string;
  createdAt: string; // ISO
}

export type TeamRole = 'member' | 'admin';

export interface TeamMembership {
  id: Id;
  userId: Id;
  teamId: Id;
  role: TeamRole;
  createdAt: string; // ISO
}

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'open' | 'done';

export interface Task {
  id: Id;
  userId: Id;
  teamId?: Id | null;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string; // ISO
  completedAt?: string | null; // ISO or null
  dueAt?: string | null; // ISO or null
}


