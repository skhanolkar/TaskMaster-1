"use client";
import React from 'react';
import {
  ResponsiveContainer,
  LineChart as RLineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line,
} from 'recharts';
import { designTokens } from '@/theme/designTokens';
import { DashboardCard } from './DashboardCard';

export type LinePoint = { date: string; created: number; completed: number };

export function LineChart({ data, title }: { data: LinePoint[]; title?: string }) {
  return (
    <DashboardCard sx={{ p: 2 }}>
      {title && (
        <div style={{ marginBottom: 8 }}>
          <span style={{ color: designTokens.palette.text.secondary }}>{title}</span>
        </div>
      )}
      <div aria-label="tasks created vs completed line chart" data-testid="line-chart" style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer>
          <RLineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
            <CartesianGrid stroke={designTokens.palette.charts.grid} strokeDasharray="3 3" />
            <XAxis dataKey="date" stroke={designTokens.palette.charts.axis} tick={{ fontSize: 12 }} />
            <YAxis stroke={designTokens.palette.charts.axis} tick={{ fontSize: 12 }} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                background: designTokens.palette.charts.tooltipBg,
                border: `1px solid ${designTokens.palette.charts.tooltipBorder}`,
                color: designTokens.palette.charts.tooltipText,
              }}
              labelStyle={{ color: designTokens.palette.charts.tooltipText }}
            />
            <Line type="monotone" dataKey="created" stroke={designTokens.palette.charts.lineVisitors} strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="completed" stroke={designTokens.palette.charts.lineOccupants} strokeWidth={3} dot={false} />
          </RLineChart>
        </ResponsiveContainer>
      </div>
    </DashboardCard>
  );
}


