"use client";
import React from 'react';
import { FormControlLabel, Switch, Tooltip } from '@mui/material';

export function ScopeToggle({
  enabled,
  onChange,
  disabled,
}: {
  enabled: boolean;
  onChange: (val: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <Tooltip title={disabled ? 'Join a team to enable team scope' : 'Toggle between personal and team scope'}>
      <FormControlLabel
        control={<Switch checked={enabled} onChange={(e) => onChange(e.target.checked)} disabled={disabled} />}
        label={enabled ? 'User + Team' : 'User only'}
      />
    </Tooltip>
  );
}


