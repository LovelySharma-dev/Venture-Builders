import React, { useEffect, useCallback, useState } from "react";
import { Protected } from "../../src/components/Protected";
import { useProductsStore } from "../../src/stores/useProductsStore";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  TextField,
  MenuItem,
  Box,
  CircularProgress,
  Pagination,
  Skeleton,
} from "@mui/material";
import Link from "next/link";
import debounce from "lodash.debounce";
import Layout from "../../src/components/Layout";
import { Chip, Rating, Stack } from "@mui/material";
import ProductCard from "../../src/components/ProductCard";
export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const {
    list,
    total,
    page,
    limit,
    loading,
    fetchProducts,
    fetchCategories,
    categories,
  } = useProductsStore((s) => ({
    list: s.list,
    total: s.total,
    page: s.page,
    limit: s.limit,
    loading: s.loading,
    fetchProducts: s.fetchProducts,
    fetchCategories: s.fetchCategories,
    categories: s.categories,
  }));

  useEffect(() => {
    fetchProducts(0, 10, "", undefined);
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Debounce search requests to reduce API calls while typing.
  const onSearch = useCallback(
    debounce((value: string) => {
      fetchProducts(0, limit, value, undefined);
    }, 400),
    [fetchProducts, limit],
  );

  const handleCategoryChange = (cat: string | undefined) => {
    fetchProducts(0, limit, "", cat);
  };

  const pagesCount = Math.ceil((total || 0) / limit);

  return (
    <Protected>
      <Layout>
        <Container sx={{ mt: 4 }}>
          <Typography variant="h5">Products</Typography>
          <Box sx={{ display: "flex", gap: 2, mt: 2, mb: 2 }}>
            <TextField
              placeholder="Search products"
              onChange={(e) => onSearch(e.target.value)}
              sx={{ flex: 1 }}
            />
            <TextField
              select
              label="Category"
              value={selectedCategory}
              onChange={(e) => {
                const value = e.target.value;
                setSelectedCategory(value);
                handleCategoryChange(value || undefined);
              }}
              sx={{ width: 220 }}
            >
              <MenuItem value="">All</MenuItem>

              {categories.map((c: any) => (
                <MenuItem key={c.slug} value={c.slug}>
                  {c.name}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          {loading ? (
            <Box sx={{ p: 6 }}>
              <Grid container spacing={2}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Grid item xs={12} sm={6} md={4} key={i}>
                    <Skeleton variant="rounded" height={250} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          ) : list.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography variant="h5">No products found</Typography>

              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Try another search term or category.
              </Typography>
            </Box>
          ) : (
            <>
              <Grid container spacing={2}>
                {list.map((p: any) => (
                  <Grid item xs={12} sm={6} md={4} key={p.id}>
                    <ProductCard product={p} />
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                <Pagination
                  count={pagesCount}
                  page={page + 1}
                  onChange={(_, value) =>
                    fetchProducts(value - 1, limit, "", undefined)
                  }
                />
              </Box>
            </>
          )}
        </Container>
      </Layout>
    </Protected>
  );
}
