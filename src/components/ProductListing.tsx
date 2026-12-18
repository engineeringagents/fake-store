"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import ProductGrid from "@/components/ProductGrid";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import StatusState from "@/components/StatusState";
import { PLP_GRID_SLOTS } from "@/config/plpSlots";
import { useBreakpointColumns } from "@/hooks/useBreakpointColumns";
import { usePlpUrlState } from "@/hooks/usePlpUrlState";
import { ALL_CATEGORIES, useProducts } from "@/hooks/useProducts";
import { SORT_OPTIONS, filterAndSortProducts, type SortKey } from "@/lib/filters";

/** Typing in the search box updates the URL after this idle delay (ms). */
const SEARCH_DEBOUNCE_MS = 300;

const CHIP_BASE =
  "inline-flex items-center rounded-full border px-3.5 py-1.5 text-sm font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";
const CHIP_ACTIVE =
  "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900";
const CHIP_INACTIVE =
  "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-500";

const FIELD_CLASS =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

/**
 * Client-side Product Listing Page: category filter, search, sort,
 * URL-synced state and all four UI states.
 */
export function ProductListing() {
  const { category, query, sort, setCategory, setQuery, setSort, resetFilters } =
    usePlpUrlState();
  const { products, categories, isLoading, error, retry } = useProducts(category);
  const columns = useBreakpointColumns();

  // Search box: local draft, debounced into the URL. `source` records which
  // URL value the draft was derived from so external URL changes
  // (back/forward, "clear filters") are adopted on render.
  const [draft, setDraft] = useState({ source: query, value: query });
  if (draft.source !== query) {
    setDraft({ source: query, value: query });
  }

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const handleQueryChange = useCallback(
    (value: string) => {
      setDraft({ source: query, value });
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        debounceRef.current = null;
        setQuery(value);
      }, SEARCH_DEBOUNCE_MS);
    },
    [query, setQuery],
  );

  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, { query, sort }),
    [products, query, sort],
  );

  const hasActiveFilters =
    query.trim() !== "" || category !== ALL_CATEGORIES || sort !== "featured";

  const handleReset = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = null;
    resetFilters();
  }, [resetFilters]);

  let body: React.ReactNode;
  if (error) {
    body = (
      <StatusState
        variant="error"
        title="We couldn't load the products"
        message={error}
        actionLabel="Try again"
        onAction={retry}
      />
    );
  } else if (isLoading) {
    body = <ProductGridSkeleton />;
  } else if (filteredProducts.length === 0) {
    body = (
      <StatusState
        variant="empty"
        title="No products match your filters"
        message={
          query.trim()
            ? `Nothing found for “${query.trim()}”. Try a different search term or clear the filters.`
            : "There are no products in this selection yet. Try another category or clear the filters."
        }
        actionLabel={hasActiveFilters ? "Clear filters" : undefined}
        onAction={hasActiveFilters ? handleReset : undefined}
      />
    );
  } else {
    body = (
      <ProductGrid
        products={filteredProducts}
        slots={PLP_GRID_SLOTS}
        columns={columns}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <nav aria-label="Filter by category" className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={category === ALL_CATEGORIES}
              onClick={() => setCategory(ALL_CATEGORIES)}
              className={`${CHIP_BASE} ${
                category === ALL_CATEGORIES ? CHIP_ACTIVE : CHIP_INACTIVE
              }`}
            >
              All
            </button>
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className={`${CHIP_BASE} ${
                  category === name ? CHIP_ACTIVE : CHIP_INACTIVE
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </nav>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="sm:w-64">
            <label
              htmlFor="plp-search"
              className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Search products
            </label>
            <input
              id="plp-search"
              type="search"
              value={draft.value}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Name or description…"
              className={FIELD_CLASS}
            />
          </div>

          <div className="sm:w-48">
            <label
              htmlFor="plp-sort"
              className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Sort by
            </label>
            <select
              id="plp-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className={FIELD_CLASS}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="text-sm text-zinc-600 dark:text-zinc-400">
        {isLoading || error
          ? "Loading products…"
          : `${filteredProducts.length} ${
              filteredProducts.length === 1 ? "product" : "products"
            }`}
      </p>

      {body}
    </div>
  );
}

export default ProductListing;
