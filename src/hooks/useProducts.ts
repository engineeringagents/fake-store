"use client";

import { useCallback, useEffect, useState } from "react";

import {
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
  isAbortError,
} from "@/lib/api";
import type { Product, ProductCategory } from "@/types/product";

/** Sentinel meaning "no category filter applied". */
export const ALL_CATEGORIES = "all" as const;

/**
 * State for `GET /products/categories` queried once on mount, and
 * `GET /products` (or `GET /products/category/{category}`) re-queried
 * whenever `selectedCategory` changes.
 */
export interface UseProductsResult {
  products: Product[];
  categories: ProductCategory[];
  isLoading: boolean;
  error: string | null;
  /** Re-runs the current request (and the categories request). */
  retry: () => void;
}

/** Result snapshot tagged with the request identity it belongs to. */
interface ProductsSnapshot {
  /** `${selectedCategory}::${reloadToken}` of the request that produced this. */
  key: string;
  products: Product[];
  error: string | null;
}

/** Normalises any thrown value into a user-facing message. */
function toMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

/**
 * @param selectedCategory Category name, or `ALL_CATEGORIES` for the full list.
 */
export function useProducts(selectedCategory: string = ALL_CATEGORIES): UseProductsResult {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [reloadToken, setReloadToken] = useState(0);
  // `null` means "no completed request yet" -> derived state below reports loading.
  const [snapshot, setSnapshot] = useState<ProductsSnapshot | null>(null);

  const requestKey = `${selectedCategory}::${reloadToken}`;

  // Categories: loaded once on mount (and again on explicit retry).
  useEffect(() => {
    const controller = new AbortController();

    fetchCategories(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setCategories(data);
      })
      .catch((err: unknown) => {
        // Aborted during cleanup -> ignore silently.
        if (isAbortError(err) || controller.signal.aborted) return;
        // Non-fatal: the PLP still works with the "All" option alone.
        setCategories([]);
      });

    return () => controller.abort();
  }, [reloadToken]);

  // Products: re-fetched whenever the selected category changes.
  // No synchronous setState here — state is only updated from the async
  // callbacks, and staleness is derived from `snapshot.key !== requestKey`.
  useEffect(() => {
    const controller = new AbortController();

    const request =
      selectedCategory === ALL_CATEGORIES || selectedCategory.trim() === ""
        ? fetchProducts(controller.signal)
        : fetchProductsByCategory(selectedCategory, controller.signal);

    request
      .then((data) => {
        // A newer request (or unmount) aborted us -> drop the stale response.
        if (controller.signal.aborted) return;
        setSnapshot({ key: requestKey, products: data, error: null });
      })
      .catch((err: unknown) => {
        // Aborted during cleanup -> ignore silently, no state updates.
        if (isAbortError(err) || controller.signal.aborted) return;
        setSnapshot({
          key: requestKey,
          products: [],
          error: toMessage(err, "Unable to load products. Please try again."),
        });
      });

    return () => controller.abort();
  }, [selectedCategory, requestKey]);

  const retry = useCallback(() => {
    setReloadToken((token) => token + 1);
  }, []);

  const isCurrent = snapshot !== null && snapshot.key === requestKey;

  return {
    products: isCurrent ? snapshot.products : [],
    categories,
    isLoading: !isCurrent,
    error: isCurrent ? snapshot.error : null,
    retry,
  };
}
