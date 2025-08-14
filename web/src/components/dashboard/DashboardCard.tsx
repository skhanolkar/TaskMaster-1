"use client";
import React from 'react';
import { Box, BoxProps } from '@mui/material';
import { designTokens } from '@/theme/designTokens';

export type DashboardCardProps = BoxProps & { children: React.ReactNode };

export const DashboardCard: React.FC<DashboardCardProps> = ({ children, sx, ...rest }) => {
  return (
    <Box
      role="region"
      sx={{
        backgroundColor: designTokens.palette.surface.card,
        border: `1px solid ${designTokens.palette.surface.borderSubtle}`,
        boxShadow: designTokens.shadows.lg,
        borderRadius: '16px',
        p: 2,
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
};


