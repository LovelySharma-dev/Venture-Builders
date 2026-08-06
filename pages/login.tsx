import React, { useState } from "react";
import { useRouter } from "next/router";
import { signIn, useSession } from "next-auth/react";
import {
  Box,
  Button,
  TextField,
  Container,
  Typography,
  Paper,
  Alert
} from "@mui/material";
import { useAuthStore } from "../src/stores/useAuthStore";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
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
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper elevation={6} sx={{ p: 5, width: "100%", borderRadius: 4 }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <AdminPanelSettingsIcon
            color="primary"
            sx={{ fontSize: 60, mb: 1 }}
          />

          <Typography variant="h4" fontWeight={700}>
            Admin Login
          </Typography>

          <Typography color="text.secondary">Sign in to continue</Typography>
        </Box>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "grid", gap: 2 }}
        >
          <TextField
            fullWidth
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <TextField
            fullWidth
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            sx={{ py: 1.5 }}
          >
            Sign in
          </Button>
          <Box
  sx={{
    mt: 3,
    p: 2,
    bgcolor: "grey.100",
    borderRadius: 2,
  }}
>
  <Typography variant="subtitle2">
    Demo Credentials
  </Typography>

  <Typography variant="body2">
    Username: <strong>emilys</strong>
  </Typography>

  <Typography variant="body2">
    Password: <strong>emilyspass</strong>
  </Typography>
</Box>
        </Box>
      </Paper>
    </Container>
  );
}
