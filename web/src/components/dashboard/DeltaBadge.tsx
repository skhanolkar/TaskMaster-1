"use client";
import React from 'react';
import { Box } from '@mui/material';

export function DeltaBadge({ value }: { value: number }) {
  const positive = value >= 0;
  const bg = positive ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)';
  const color = positive ? '#22C55E' : '#EF4444';
  const border = positive ? '1px solid rgba(34,197,94,0.35)' : '1px solid rgba(239,68,68,0.35)';
  const label = `${positive ? '+' : ''}${value}%`;
  return (
    <Box component="span" sx={{ display: 'inline-block', px: 1, py: 0.25, borderRadius: 1, backgroundColor: bg, color, border }} aria-label={`delta ${label}`}>
      {label}
    </Box>
  );
}


