import React from "react";
import Link from "next/link";
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Rating,
  Stack,
} from "@mui/material";

type Props = {
  product: any;
};

function ProductCard({ product }: Props) {
  return (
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
        image={product.thumbnail || product.images?.[0]}
        alt={product.title}
      />

      <CardContent>
        <Typography variant="subtitle1" fontWeight={600}>
          {product.title}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          ${product.price}
        </Typography>

        <Stack spacing={1} sx={{ mt: 1 }}>
          <Chip
            label={
              typeof product.category === "string"
                ? product.category
                : product.category?.name
            }
            size="small"
            color="primary"
          />

          <Rating
            value={product.rating}
            precision={0.5}
            readOnly
            size="small"
          />
        </Stack>
      </CardContent>

      <CardActions>
        <Link href={`/products/${product.id}`}>
          <Button size="small">View</Button>
        </Link>
      </CardActions>
    </Card>
  );
}

export default React.memo(ProductCard);