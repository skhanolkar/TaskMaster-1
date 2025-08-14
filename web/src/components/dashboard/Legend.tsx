"use client";
import React from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { designTokens } from '@/theme/designTokens';

export function Legend() {
  const items = [
    { label: 'Online', color: designTokens.palette.statusDots.online },
    { label: 'Delayed', color: designTokens.palette.statusDots.delayed },
    { label: 'Offline', color: designTokens.palette.statusDots.offline },
  ];
  return (
    <Stack direction="row" spacing={2} role="list" aria-label="status legend">
      {items.map((it) => (
        <Stack key={it.label} role="listitem" direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 8, height: 8, borderRadius: '9999px', backgroundColor: it.color }} />
          <Typography variant="caption" color="text.secondary">{it.label}</Typography>
        </Stack>
      ))}
    </Stack>
  );
}


