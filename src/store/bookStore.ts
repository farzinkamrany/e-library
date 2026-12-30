import { create } from "zustand";

const MAX_HISTORY_ITEMS = 10;

export type BookSortField = "title" | "author" | "category";

interface BookStore {
  search: string;
  category: string;
  sortBy: BookSortField;
  history: string[];
  setSearch: (s: string) => void;
  setCategory: (c: string) => void;
  setSortBy: (s: BookSortField) => void;
  addHistory: (query: string) => void;
  clearHistory: () => void;
}

export const useBookStore = create<BookStore>((set) => ({
  search: "",
  category: "همه",
  sortBy: "title",
  history: [],
  setSearch: (s) => set({ search: s }),
  setCategory: (c) => set({ category: c }),
  setSortBy: (s) => set({ sortBy: s }),
  addHistory: (query) =>
    set((state) => {
      const normalized = query.trim();
      if (!normalized) return state;
      const deduped = [
        normalized,
        ...state.history.filter((item) => item !== normalized),
      ].slice(0, MAX_HISTORY_ITEMS);
      return { history: deduped };
    }),
  clearHistory: () => set({ history: [] }),
}));
