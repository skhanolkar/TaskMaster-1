"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/providers/SessionProvider';
import { Container, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { ensureSeed } from '@/services/seed';
import { taskService } from '@/services/taskService';
import { statsService } from '@/services/statsService';
import { LineChart } from '@/components/dashboard/LineChart';
import { DonutChart } from '@/components/dashboard/DonutChart';
import { StatCard } from '@/components/dashboard/StatCard';
import { DeltaBadge } from '@/components/dashboard/DeltaBadge';
import { Legend } from '@/components/dashboard/Legend';
import { ScopeToggle } from '@/components/dashboard/ScopeToggle';
import { StorageVersionBanner } from '@/components/dashboard/StorageVersionBanner';

export default function DashboardPage() {
  const { session } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (!session.userId) {
      router.replace('/signin');
    }
  }, [session.userId, router]);

  if (!session.userId) return null;

  const [includeTeam, setIncludeTeam] = React.useState(true);
  const [now] = React.useState(() => new Date());
  const [lineData, setLineData] = React.useState<{ date: string; created: number; completed: number }[]>([]);
  const [donutPercent, setDonutPercent] = React.useState(0);
  const [stats, setStats] = React.useState<{ open: number; completed7: number; overdue: number; deltaWoW: number }>({ open: 0, completed7: 0, overdue: 0, deltaWoW: 0 });

  React.useEffect(() => {
    ensureSeed();
  }, []);

  React.useEffect(() => {
    async function load() {
      const scope = { userId: session.userId!, teamId: includeTeam ? 'team_demo' : undefined };
      const from = new Date(now);
      from.setDate(from.getDate() - 13);
      const tasks = await taskService.listTasks({ ...scope, from, to: now });
      const series = statsService.computeLineSeries(tasks, 14, now);
      setLineData(series.created.map((p, i) => ({ date: p.date, created: p.count, completed: series.completed[i].count })));
      const donut = statsService.computeCompletionDonut(tasks, 7, now);
      setDonutPercent(donut.percent);
      setStats(statsService.computeStatCards(tasks, now));
    }
    load();
  }, [includeTeam, now, session.userId]);

  return (
    <Container sx={{ py: 6 }}>
      <StorageVersionBanner />
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h2">Dashboard</Typography>
        <ScopeToggle enabled={includeTeam} onChange={setIncludeTeam} />
      </Stack>
      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>
          <LineChart title="Last 14 days" data={lineData} />
        </Grid>
        <Grid item xs={12} md={4}>
          <DonutChart title="Completion (7d)" percent={donutPercent} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Open" value={stats.open} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Completed (7d)" value={stats.completed7} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Overdue" value={stats.overdue} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="WoW" value={<DeltaBadge value={stats.deltaWoW} />} />
        </Grid>
        <Grid item xs={12}>
          <Legend />
        </Grid>
      </Grid>
    </Container>
  );
}


