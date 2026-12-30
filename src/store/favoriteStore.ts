import { create } from "zustand";

interface FavoriteStore {
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

const FAVORITES_KEY = "favorites";

export function loadFavorites(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is number => typeof item === "number");
  } catch {
    return [];
  }
}

function saveFavorites(favorites: number[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export const useFavoriteStore = create<FavoriteStore>((set, get) => ({
  favorites: loadFavorites(),
  toggleFavorite: (id) =>
    set((state) => {
      const newFavs = state.favorites.includes(id)
        ? state.favorites.filter((f) => f !== id)
        : [...state.favorites, id];
      saveFavorites(newFavs);
      return { favorites: newFavs };
    }),
  isFavorite: (id) => get().favorites.includes(id),
}));
