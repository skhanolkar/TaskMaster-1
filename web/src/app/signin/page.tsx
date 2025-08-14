"use client";
import { Button, Container, Stack, TextField, Typography } from '@mui/material';
import React from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/providers/SessionProvider';

export default function SignInPage() {
  const { signIn } = useSession();
  const [email, setEmail] = React.useState('demo@example.com');
  const [name, setName] = React.useState('Demo User');
  const router = useRouter();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    signIn(email, name);
    router.push('/dashboard');
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Stack component="form" spacing={2} onSubmit={onSubmit}>
        <Typography variant="h2">Sign in</Typography>
        <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Button type="submit" variant="contained">Continue</Button>
      </Stack>
    </Container>
  );
}


