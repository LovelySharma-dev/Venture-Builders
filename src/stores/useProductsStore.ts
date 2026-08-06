import create from "zustand";
import axios from "axios";

type Product = any;
type Category = {
  slug: string;
  name: string;
  url: string;
};



type ProductsState = {
  list: Product[];
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  query: string;
  category?: string;
  categories: Category[];
  cache: Record<string, { ts: number; data: any }>;
  fetchProducts: (page?: number, limit?: number, query?: string, category?: string) => Promise<void>;
  getProductById: (id: number) => Promise<Product | null>;
  fetchCategories: () => Promise<void>;
};

// Cache data for 2 minutes to reduce unnecessary API requests
// and improve user experience.
const CACHE_TTL = 1000 * 60 * 2;

export const useProductsStore = create<ProductsState>((set, get) => ({
  list: [],
  total: 0,
  page: 0,
  limit: 10,
  loading: false,
  query: "",
  category: undefined,
  categories: [],
  cache: {},
  fetchProducts: async (page = 0, limit = 10, query = "", category) => {
    const skip = page * limit;
    const cacheKey = `products-${page}-${limit}-${query}-${category ?? "all"}`;
    const { cache } = get();
    if (cache[cacheKey] && Date.now() - cache[cacheKey].ts < CACHE_TTL) {
      const cached = cache[cacheKey].data;
      set({ list: cached.products, total: cached.total, page, limit, query, category });
      return;
    }

    set({ loading: true });
    try {
      let url = "";
      if (query) {
        url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`;
      } else if (category) {
        url = `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }
      const res = await axios.get(url);
      const products = res.data.products ?? res.data;
      const total = res.data.total ?? products.length;
      set((state) => ({ ...state, list: products, total, page, limit, query, category }));
      set((state) => ({ cache: { ...state.cache, [cacheKey]: { ts: Date.now(), data: { products, total } } } }));
    } catch (err) {
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },
  getProductById: async (id: number) => {
    const cacheKey = `product-${id}`;
    const { cache } = get();
    // Return cached data if it is still valid.
    if (cache[cacheKey] && Date.now() - cache[cacheKey].ts < CACHE_TTL) {
      return cache[cacheKey].data;
    }
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      set((state) => ({ cache: { ...state.cache, [cacheKey]: { ts: Date.now(), data: res.data } } }));
      return res.data;
    } catch (err) {
      console.error(err);
      return null;
    }
  },
  fetchCategories: async () => {
  try {
    const res = await axios.get("https://dummyjson.com/products/categories");

    console.log("Categories:", res.data); 

    set({ categories: res.data });
  } catch (err) {
    console.error(err);
  }
},
}));
