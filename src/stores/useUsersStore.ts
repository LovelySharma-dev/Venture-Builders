import create from "zustand";
import axios from "axios";

type User = any;

type UsersState = {
  list: User[];
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  query: string;
  cache: Record<string, { ts: number; data: any }>;
  fetchUsers: (page?: number, limit?: number, query?: string) => Promise<void>;
  getUserById: (id: number) => Promise<User | null>;
};

const CACHE_TTL = 1000 * 60 * 2; // 2 minutes

export const useUsersStore = create<UsersState>((set, get) => ({
  list: [],
  total: 0,
  page: 0,
  limit: 10,
  loading: false,
  query: "",
  cache: {},
  // Fetch users from DummyJSON with pagination and search support.
  fetchUsers: async (page = 0, limit = 10, query = "") => {
    const skip = page * limit;
    const cacheKey = `users-${page}-${limit}-${query}`;
    const { cache } = get();
    if (cache[cacheKey] && Date.now() - cache[cacheKey].ts < CACHE_TTL) {
      const cached = cache[cacheKey].data;
      set({ list: cached.users, total: cached.total, page, limit, query });
      return;
    }

    set({ loading: true });
    try {
      const url = query
        ? `https://dummyjson.com/users/search?q=${encodeURIComponent(query)}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
      const res = await axios.get(url);
      const users = res.data.users ?? res.data;
      const total = res.data.total ?? users.length;
      set((state) => ({ ...state, list: users, total, page, limit, query }));
      set((state) => ({ cache: { ...state.cache, [cacheKey]: { ts: Date.now(), data: { users, total } } } }));
    } catch (err) {
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },
  getUserById: async (id: number) => {
    const cacheKey = `user-${id}`;
    const { cache } = get();
    if (cache[cacheKey] && Date.now() - cache[cacheKey].ts < CACHE_TTL) {
      return cache[cacheKey].data;
    }
    try {
      const res = await axios.get(`https://dummyjson.com/users/${id}`);
      set((state) => ({ cache: { ...state.cache, [cacheKey]: { ts: Date.now(), data: res.data } } }));
      return res.data;
    } catch (err) {
      console.error(err);
      return null;
    }
  },
}));
