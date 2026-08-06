import React, { useEffect, useState } from "react";
import { Protected } from "../../src/components/Protected";
import { useProductsStore } from "../../src/stores/useProductsStore";
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Alert,
  Chip,
  Rating,
  Stack,
  CircularProgress,
} from "@mui/material";
import Carousel from "react-material-ui-carousel";
import Link from "next/link";
import { useRouter } from "next/router";
import Layout from "../../src/components/Layout";

export default function ProductDetail() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const idParam = router.query.id;
  const id = typeof idParam === "string" ? Number(idParam) : Number(idParam);
  const { getProductById } = useProductsStore();
  const [product, setProduct] = useState<any | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getProductById(id).then((p) => {
      setProduct(p);
      setLoading(false);
    });
  }, [id, getProductById]);

  if (loading) {
    return (
      <Protected>
        <Container
          sx={{
            mt: 4,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <CircularProgress />
        </Container>
      </Protected>
    );
  }

  if (!product) {
    return (
      <Protected>
        <Container sx={{ mt: 4 }}>
          <Alert severity="warning">Product not found.</Alert>
        </Container>
      </Protected>
    );
  }

  return (
    <Protected>
      <Layout>
        <Container sx={{ mt: 4 }}>
          <Link href="/products">
            <Button variant="outlined">Back to Products</Button>
          </Link>
          <Paper sx={{ p: 3, mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Carousel autoPlay={false} navButtonsAlwaysVisible>
                  {product.images?.map((img: string) => (
                    <Box
                      key={img}
                      component="img"
                      src={img}
                      sx={{
                        width: "100%",
                        height: 350,
                        objectFit: "contain",
                        borderRadius: 2,
                      }}
                    />
                  ))}
                </Carousel>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h5">{product.title}</Typography>
                <Stack spacing={2} sx={{ mt: 2 }}>
                  <Typography variant="h5">{product.title}</Typography>

                  <Typography>{product.description}</Typography>

                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    <Chip label={`$${product.price}`} color="success" />
                    <Chip label={product.category} color="primary" />
                    <Chip label={product.brand} variant="outlined" />
                  </Stack>

                  <Rating value={product.rating} precision={0.5} readOnly />

                  <Typography>
                    <strong>Stock:</strong> {product.stock}
                  </Typography>
                </Stack>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Layout>
    </Protected>
  );
}
