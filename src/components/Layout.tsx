import Link from "next/link";
import { useRouter } from "next/router";
import { signOut } from "next-auth/react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Stack,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import LogoutIcon from "@mui/icons-material/Logout";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <>
      <AppBar position="sticky" elevation={2}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: 700 }}
          >
             Help Study Abroad
          </Typography>

          <Stack  direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Button
              component={Link}
              href="/dashboard"
              startIcon={<DashboardIcon />}
              color={
                router.pathname === "/dashboard"
                  ? "secondary"
                  : "inherit"
              }
              variant={
                router.pathname === "/dashboard"
                  ? "contained"
                  : "text"
              }
            >
              Dashboard
            </Button>

            <Button
              component={Link}
              href="/users"
              startIcon={<PeopleIcon />}
              color={
                router.pathname.startsWith("/users")
                  ? "secondary"
                  : "inherit"
              }
              variant={
                router.pathname.startsWith("/users")
                  ? "contained"
                  : "text"
              }
            >
              Users
            </Button>

            <Button
              component={Link}
              href="/products"
              startIcon={<Inventory2Icon />}
              color={
                router.pathname.startsWith("/products")
                  ? "secondary"
                  : "inherit"
              }
              variant={
                router.pathname.startsWith("/products")
                  ? "contained"
                  : "text"
              }
            >
              Products
            </Button>

            <Button
              variant="outlined"
              color="error"
              startIcon={<LogoutIcon />}
              onClick={() => signOut()}
            >
              Logout
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {children}
      </Container>
    </>
  );
}