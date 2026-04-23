import { useState, useCallback } from "react";

export interface RecentSearch {
  name: string;
  city: string;
  ts: number; // timestamp for ordering
}

const KEY = "rsp_recent_searches";
const MAX = 5;

function load(): RecentSearch[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

function save(items: RecentSearch[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function useRecentSearches() {
  const [recents, setRecents] = useState<RecentSearch[]>(load);

  const push = useCallback((name: string, city: string) => {
    setRecents((prev) => {
      // dedupe by same name+city (case-insensitive)
      const filtered = prev.filter(
        (r) =>
          !(
            r.name.toLowerCase() === name.toLowerCase() &&
            r.city.toLowerCase() === city.toLowerCase()
          ),
      );
      const next = [{ name, city, ts: Date.now() }, ...filtered].slice(0, MAX);
      save(next);
      return next;
    });
  }, []);

  const remove = useCallback((idx: number) => {
    setRecents((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      save(next);
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    save([]);
    setRecents([]);
  }, []);

  return { recents, push, remove, clearAll };
}
