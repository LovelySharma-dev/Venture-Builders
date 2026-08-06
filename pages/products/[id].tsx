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
} from "@mui/material";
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
    getProductById(id).then((p) => setProduct(p));
    setLoading(false);
  }, [id, getProductById]);

  if (loading) {
    return (
      <Protected>
        <Container sx={{ mt: 4, textAlign: "center" }}>Loading...</Container>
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
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  {product.images?.map((src: string, idx: number) => (
                    <Box
                      key={idx}
                      component="img"
                      src={src}
                      sx={{
                        width: 160,
                        height: 120,
                        objectFit: "cover",
                        borderRadius: 1,
                      }}
                    />
                  ))}
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h5">{product.title}</Typography>
                <Typography variant="subtitle1">
                  ${product.price} • {product.category}
                </Typography>
                <Typography sx={{ mt: 2 }}>{product.description}</Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography>
                    <strong>Rating:</strong> {product.rating}
                  </Typography>
                  <Typography>
                    <strong>Stock:</strong> {product.stock}
                  </Typography>
                  <Typography>
                    <strong>Brand:</strong> {product.brand}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Layout>
    </Protected>
  );
}
