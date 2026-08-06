import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useUsersStore } from "../../src/stores/useUsersStore";
import { Protected } from "../../src/components/Protected";
import { Container, Typography, Paper, Box, Button } from "@mui/material";
import Link from "next/link";
import Layout from "../../src/components/Layout";

export default function UserDetail() {
  const router = useRouter();
  const id = Number(router.query.id);
  const getUserById = useUsersStore((s) => s.getUserById);
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    if (!id) return;
    getUserById(id).then((u) => setUser(u));
  }, [id, getUserById]);

  if (!user) {
    return (
      <Protected>
        <Container sx={{ mt: 4 }}>
          <Typography>Loading...</Typography>
        </Container>
      </Protected>
    );
  }

  return (
    <Protected>
      <Layout>
        <Container sx={{ mt: 4 }}>
        <Link href="/users"><Button variant="outlined">Back to Users</Button></Link>
        <Paper sx={{ p: 3, mt: 2 }}>
          <Typography variant="h5">{user.firstName} {user.lastName}</Typography>
          <Box sx={{ mt: 2 }}>
            <Typography><strong>Email:</strong> {user.email}</Typography>
            <Typography><strong>Phone:</strong> {user.phone}</Typography>
            <Typography><strong>Gender:</strong> {user.gender}</Typography>
            <Typography><strong>Company:</strong> {user.company?.name}</Typography>
            <Typography><strong>Address:</strong> {user.address?.address}, {user.address?.city}</Typography>
          </Box>
        </Paper>
      </Container>
      </Layout>
    </Protected>
  );
}
