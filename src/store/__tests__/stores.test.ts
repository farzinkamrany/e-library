import { useBookStore } from "../bookStore";
import { loadFavorites, useFavoriteStore } from "../favoriteStore";

describe("e-library Zustand stores", () => {
  beforeEach(() => {
    window.localStorage.clear();
    useBookStore.setState({
      search: "",
      category: "همه",
      sortBy: "title",
      history: [],
    });
    useFavoriteStore.setState({ favorites: [] });
  });

  test("setSearch does not pollute search history on every keystroke", () => {
    useBookStore.getState().setSearch("a");
    useBookStore.getState().setSearch("ab");
    useBookStore.getState().setSearch("abc");
    expect(useBookStore.getState().search).toBe("abc");
    expect(useBookStore.getState().history).toEqual([]);
  });

  test("addHistory trims, deduplicates, and caps items at 10", () => {
    const { addHistory } = useBookStore.getState();
    addHistory("   ");
    expect(useBookStore.getState().history).toEqual([]);

    for (let i = 1; i <= 12; i++) {
      addHistory(`book-${i}`);
    }
    addHistory("  book-5  ");

    const history = useBookStore.getState().history;
    expect(history).toHaveLength(10);
    expect(history[0]).toBe("book-5");
    expect(history.filter((x) => x === "book-5")).toHaveLength(1);
  });

  test("loadFavorites safely recovers from corrupted localStorage", () => {
    window.localStorage.setItem("favorites", "{invalid-json");
    expect(loadFavorites()).toEqual([]);

    window.localStorage.setItem("favorites", JSON.stringify([1, "bad", 3, null]));
    expect(loadFavorites()).toEqual([1, 3]);
  });

  test("toggleFavorite persists updates to localStorage", () => {
    useFavoriteStore.getState().toggleFavorite(42);
    expect(useFavoriteStore.getState().isFavorite(42)).toBe(true);
    expect(loadFavorites()).toEqual([42]);

    useFavoriteStore.getState().toggleFavorite(42);
    expect(useFavoriteStore.getState().isFavorite(42)).toBe(false);
    expect(loadFavorites()).toEqual([]);
  });
});
