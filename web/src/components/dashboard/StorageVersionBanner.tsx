"use client";
import React from 'react';
import { Alert, Button, Stack } from '@mui/material';
import { createStorage, CURRENT_VERSION, VERSION_KEY } from '@/storage';

export function StorageVersionBanner() {
  const storage = createStorage();
  if (!storage.versionMismatch) return null;

  const onReset = () => {
    try {
      if (typeof window !== 'undefined') {
        const ls = window.localStorage;
        Object.keys(ls)
          .filter((k) => k.startsWith('tm_'))
          .forEach((k) => ls.removeItem(k));
        ls.setItem(VERSION_KEY, CURRENT_VERSION);
        window.location.reload();
      }
    } catch {
      // ignore
    }
  };

  return (
    <Alert severity="warning" role="alert" action={<Button onClick={onReset}>Reset data</Button>}>
      Incompatible data version detected. Reset local data to continue.
    </Alert>
  );
}


