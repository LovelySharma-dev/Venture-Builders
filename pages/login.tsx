import React, { useState } from "react";
import { useRouter } from "next/router";
import { signIn, useSession } from "next-auth/react";
import { Box, Button, TextField, Container, Typography, Paper } from "@mui/material";
import { useAuthStore } from "../src/stores/useAuthStore";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { data: session } = useSession();
  const setAuth = useAuthStore((s) => s.setAuth);

  React.useEffect(() => {
    if (session) {
      const token = (session as any).accessToken;
      const user = (session as any).user;
      if (token) {
        setAuth(token, user);
        router.push("/dashboard");
      }
    }
  }, [session, router, setAuth]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", {
      redirect: false,
      username,
      password,
    });
    if ((res as any)?.error) {
      setError("Login failed. Check credentials.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ mt: 8, p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Admin Login
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
          <TextField label="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <TextField label="Password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
          {error && <Typography color="error">{error}</Typography>}
          <Button type="submit" variant="contained">Sign in</Button>
        </Box>
      </Paper>
    </Container>
  );
}
