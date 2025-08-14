import { Task } from '@/domain/types';
import { addDays, endOfDay, isAfter, isBefore, startOfDay, subDays } from 'date-fns';

type DayBucket = { date: string; count: number };

export type LineSeries = {
  created: DayBucket[];
  completed: DayBucket[];
};

export type Donut = { completed: number; total: number; percent: number };

export type StatCards = {
  open: number;
  completed7: number;
  overdue: number;
  deltaWoW: number; // percentage delta week-over-week
};

function toISODateOnly(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function inRange(dateISO: string | null | undefined, from: Date, to: Date): boolean {
  if (!dateISO) return false;
  const d = new Date(dateISO);
  return !isBefore(d, startOfDay(from)) && !isAfter(d, endOfDay(to));
}

function makeWindowDays(windowDays: number, now: Date): string[] {
  const start = subDays(startOfDay(now), windowDays - 1);
  const days: string[] = [];
  for (let i = 0; i < windowDays; i += 1) {
    days.push(toISODateOnly(addDays(start, i)));
  }
  return days;
}

export const statsService = {
  computeLineSeries(tasks: Task[], windowDays: number, now: Date): LineSeries {
    const days = makeWindowDays(windowDays, now);
    const from = new Date(days[0]);
    const to = endOfDay(now);

    const createdMap = new Map<string, number>(days.map((d) => [d, 0]));
    const completedMap = new Map<string, number>(days.map((d) => [d, 0]));

    for (const t of tasks) {
      if (inRange(t.createdAt, from, to)) {
        const key = toISODateOnly(new Date(t.createdAt));
        createdMap.set(key, (createdMap.get(key) ?? 0) + 1);
      }
      if (t.completedAt && inRange(t.completedAt, from, to)) {
        const key = toISODateOnly(new Date(t.completedAt));
        completedMap.set(key, (completedMap.get(key) ?? 0) + 1);
      }
    }

    return {
      created: days.map((d) => ({ date: d, count: createdMap.get(d) ?? 0 })),
      completed: days.map((d) => ({ date: d, count: completedMap.get(d) ?? 0 })),
    };
  },

  computeCompletionDonut(tasks: Task[], windowDays: number, now: Date): Donut {
    const days = makeWindowDays(windowDays, now);
    const from = new Date(days[0]);
    const to = endOfDay(now);

    const inWindowCreated = tasks.filter((t) => inRange(t.createdAt, from, to));
    const total = inWindowCreated.length;
    const completed = inWindowCreated.filter((t) => t.completedAt && inRange(t.completedAt, from, to)).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { completed, total, percent };
  },

  computeStatCards(tasks: Task[], now: Date): StatCards {
    const open = tasks.filter((t) => t.status === 'open').length;

    const from7 = subDays(startOfDay(now), 6);
    const completed7 = tasks.filter((t) => t.completedAt && inRange(t.completedAt, from7, now)).length;

    const overdue = tasks.filter((t) => t.status === 'open' && t.dueAt && new Date(t.dueAt) < startOfDay(now)).length;

    const prevFrom = subDays(startOfDay(now), 13);
    const prevTo = subDays(endOfDay(now), 7);
    const prev7 = tasks.filter((t) => t.completedAt && inRange(t.completedAt, prevFrom, prevTo)).length;
    const deltaWoW = Math.max(-100, Math.round(((completed7 - prev7) / Math.max(1, prev7)) * 100));

    return { open, completed7, overdue, deltaWoW };
  },
};


