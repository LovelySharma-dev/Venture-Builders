import React, { useEffect, useCallback } from "react";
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
export default function ProductsPage() {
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
              placeholder="Category"
              onChange={(e) =>
                handleCategoryChange(e.target.value || undefined)
              }
              sx={{ width: 220 }}
            >
              <MenuItem value="">All</MenuItem>
              {categories.map((c) => (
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
                    <Card
                      sx={{
                        height: "100%",
                        borderRadius: 3,
                        transition: "0.25s",
                        "&:hover": {
                          transform: "translateY(-6px)",
                          boxShadow: 8,
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="140"
                        image={p.thumbnail || p.images?.[0]}
                        alt={p.title}
                      />

                      <CardContent>
                        <Typography variant="subtitle1">{p.title}</Typography>

                        <Typography variant="body2">${p.price}</Typography>

                        <Stack spacing={1} sx={{ mt: 1 }}>
                          <Chip
                            label={
                              typeof p.category === "string"
                                ? p.category
                                : p.category?.name
                            }
                            size="small"
                            color="primary"
                          />

                          <Rating
                            value={p.rating}
                            precision={0.5}
                            readOnly
                            size="small"
                          />
                        </Stack>
                      </CardContent>

                      <CardActions>
                        <Link href={`/products/${p.id}`} passHref>
                          <Button size="small">View</Button>
                        </Link>
                      </CardActions>
                    </Card>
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
