"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { ALL_CATEGORIES } from "@/hooks/useProducts";
import { isSortKey, type SortKey } from "@/lib/filters";

/** Default sort applied when the URL carries no (or an invalid) `sort` param. */
export const DEFAULT_SORT: SortKey = "featured";

export interface PlpUrlState {
  category: string;
  query: string;
  sort: SortKey;
  setCategory: (category: string) => void;
  setQuery: (query: string) => void;
  setSort: (sort: SortKey) => void;
  resetFilters: () => void;
}

/** Values that are treated as "unset" and therefore stripped from the URL. */
function isDefaultValue(key: string, value: string): boolean {
  if (value === "") return true;
  if (key === "category" && value === ALL_CATEGORIES) return true;
  if (key === "sort" && value === DEFAULT_SORT) return true;
  return false;
}

/**
 * Reads and writes the PLP filter state (`category`, `q`, `sort`) as URL
 * search params so views are shareable and survive a refresh.
 */
export function usePlpUrlState(): PlpUrlState {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawSort = searchParams.get("sort");
  const category = searchParams.get("category") ?? ALL_CATEGORIES;
  const query = searchParams.get("q") ?? "";
  const sort: SortKey = isSortKey(rawSort) ? rawSort : DEFAULT_SORT;

  const update = useCallback(
    (patch: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(patch)) {
        if (value === null || isDefaultValue(key, value)) {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }

      const queryString = params.toString();
      router.replace(
        queryString ? `${pathname}?${queryString}` : pathname,
        { scroll: false },
      );
    },
    [pathname, router, searchParams],
  );

  const setCategory = useCallback(
    (next: string) => update({ category: next }),
    [update],
  );
  const setQuery = useCallback(
    (next: string) => update({ q: next }),
    [update],
  );
  const setSort = useCallback(
    (next: SortKey) => update({ sort: next }),
    [update],
  );
  const resetFilters = useCallback(
    () => update({ category: null, q: null, sort: null }),
    [update],
  );

  return { category, query, sort, setCategory, setQuery, setSort, resetFilters };
}
