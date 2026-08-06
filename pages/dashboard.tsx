import React from "react";
import { Protected } from "../src/components/Protected";
import Layout from "../src/components/Layout";
import Link from "next/link";

import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import Inventory2Icon from "@mui/icons-material/Inventory2";

export default function Dashboard() {
  return (
    <Protected>
      <Layout>
        <Container maxWidth="lg" sx={{ mt: 5 }}>
          <Typography variant="h3" fontWeight={700}>
            Welcome 👋
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 5 }}
          >
            Manage users and products from your dashboard.
          </Typography>

          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  borderRadius: 3,
                  height: "100%",
                  transition: "0.2s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ color: "primary.main", mb: 2 }}>
                    <PeopleIcon sx={{ fontSize: 50 }} />
                  </Box>

                  <Typography variant="h5" gutterBottom>
                    Users
                  </Typography>

                  <Typography color="text.secondary">
                    Browse, search and view registered users.
                  </Typography>
                </CardContent>

                <CardActions sx={{ p: 2 }}>
                  <Link href="/users" passHref>
                    <Button variant="contained">
                      Open Users
                    </Button>
                  </Link>
                </CardActions>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  borderRadius: 3,
                  height: "100%",
                  transition: "0.2s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ color: "primary.main", mb: 2 }}>
                    <Inventory2Icon sx={{ fontSize: 50 }} />
                  </Box>

                  <Typography variant="h5" gutterBottom>
                    Products
                  </Typography>

                  <Typography color="text.secondary">
                    Browse products with search, categories and details.
                  </Typography>
                </CardContent>

                <CardActions sx={{ p: 2 }}>
                  <Link href="/products" passHref>
                    <Button variant="contained">
                      Open Products
                    </Button>
                  </Link>
                </CardActions>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Layout>
    </Protected>
  );
}