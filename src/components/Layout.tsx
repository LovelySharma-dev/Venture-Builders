import Link from "next/link";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from "@mui/material";
import { signOut } from "next-auth/react";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Help Study Abroad
          </Typography>

          <Button color="inherit" component={Link} href="/dashboard">
            Dashboard
          </Button>

          <Button color="inherit" component={Link} href="/users">
            Users
          </Button>

          <Button color="inherit" component={Link} href="/products">
            Products
          </Button>

          <Button color="inherit" onClick={() => signOut()}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        {children}
      </Container>
    </>
  );
}