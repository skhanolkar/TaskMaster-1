"use client";
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { DashboardCard } from './DashboardCard';
import { designTokens } from '@/theme/designTokens';

export function DonutChart({ percent, title }: { percent: number; title?: string }) {
  const value = Math.max(0, Math.min(100, percent));
  const data = [
    { name: 'Completed', value },
    { name: 'Remaining', value: 100 - value },
  ];
  const COLORS = [designTokens.palette.semantic.success, designTokens.palette.surface.borderSubtle];

  return (
    <DashboardCard sx={{ p: 2 }}>
      {title && (
        <div style={{ marginBottom: 8 }}>
          <span style={{ color: designTokens.palette.text.secondary }}>{title}</span>
        </div>
      )}
      <div aria-label="completion donut" data-testid="donut-chart" style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <span style={{ color: designTokens.typography.hierarchyColors.title, fontSize: 18, fontWeight: 700 }}>{value}%</span>
      </div>
    </DashboardCard>
  );
}


