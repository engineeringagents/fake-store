/**
 * Pure, framework-agnostic search and sort helpers for the product listing page.
 */

import type { Product } from "@/types/product";

/** Sort options exposed in the PLP toolbar. */
export type SortKey = "featured" | "price-asc" | "price-desc" | "rating-desc";

/** Human-readable labels for each sort option. */
export const SORT_OPTIONS: ReadonlyArray<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating-desc", label: "Top rated" },
];

/** Type guard for untrusted URL search params. */
export function isSortKey(value: string | null | undefined): value is SortKey {
  return SORT_OPTIONS.some((option) => option.value === value);
}

/**
 * Case-insensitive search over product title and description.
 * A blank/whitespace-only query returns the original array untouched.
 */
export function searchProducts(products: readonly Product[], query: string): Product[] {
  const needle = query.trim().toLowerCase();
  if (needle.length === 0) {
    return products.slice();
  }
  return products.filter((product) => {
    return (
      product.title.toLowerCase().includes(needle) ||
      product.description.toLowerCase().includes(needle)
    );
  });
}

/** Stable tie-breaker so equal prices/ratings keep a deterministic order. */
function byId(a: Product, b: Product): number {
  return a.id - b.id;
}

/**
 * Returns a new array sorted by the given key. Never mutates the input.
 *
 * - `featured`     — preserves the API's original ordering.
 * - `price-asc`    — cheapest first.
 * - `price-desc`   — most expensive first.
 * - `rating-desc`  — highest rated first (tie-break: rating count, then id).
 */
export function sortProducts(products: readonly Product[], sort: SortKey): Product[] {
  const copy = products.slice();

  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price || byId(a, b));
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price || byId(a, b));
    case "rating-desc":
      return copy.sort(
        (a, b) =>
          b.rating.rate - a.rating.rate || b.rating.count - a.rating.count || byId(a, b),
      );
    case "featured":
    default:
      return copy;
  }
}

/** Convenience pipeline: search first, then sort. */
export function filterAndSortProducts(
  products: readonly Product[],
  options: { query: string; sort: SortKey },
): Product[] {
  return sortProducts(searchProducts(products, options.query), options.sort);
}
