import React from "react";
import { Protected } from "../src/components/Protected";
import { Container, Typography, Button, Stack } from "@mui/material";
import Link from "next/link";
import Layout from "../src/components/Layout";

export default function Dashboard() {
  return (
    <Protected>
      <Layout>
        <Container sx={{ mt: 4 }}>
        <Typography variant="h4">Dashboard</Typography>
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Link href="/users" passHref><Button variant="outlined">Users</Button></Link>
          <Link href="/products" passHref><Button variant="outlined">Products</Button></Link>
        </Stack>
      </Container>
      </Layout>
    </Protected>
  );
}
