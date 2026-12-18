/**
 * Framework-agnostic Fake Store API client.
 * No React imports here — this module is pure network + types.
 */

import type { Product, ProductCategories } from "@/types/product";

/** Base URL for every Fake Store API request. */
export const API_BASE_URL = "https://fakestoreapi.com";

/** Error thrown for any failed Fake Store API request. */
export class ApiError extends Error {
  readonly status: number;
  readonly path: string;
  readonly url: string;

  constructor(message: string, options: { status: number; path: string; url: string }) {
    super(message);
    this.name = "ApiError";
    this.status = options.status;
    this.path = options.path;
    this.url = options.url;
  }
}

/**
 * Performs a JSON `GET` request against the Fake Store API.
 *
 * @param path   Path relative to {@link API_BASE_URL}, e.g. `"/products"`.
 * @param signal Optional abort signal forwarded to `fetch` so callers can
 *               cancel in-flight requests (avoids race conditions).
 * @throws {ApiError} When the response is not ok or the payload is not JSON.
 */
async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const url = `${API_BASE_URL}${path}`;

  let res: Response;
  try {
    res = await fetch(url, {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    // Re-throw aborts untouched so callers can detect `AbortError` by name.
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }
    const reason = error instanceof Error ? error.message : String(error);
    throw new ApiError(`Network error while requesting ${url}: ${reason}`, {
      status: 0,
      path,
      url,
    });
  }

  if (!res.ok) {
    throw new ApiError(
      `Request to ${url} failed with ${res.status} ${res.statusText || "Error"}`,
      { status: res.status, path, url },
    );
  }

  try {
    return (await res.json()) as T;
  } catch {
    throw new ApiError(`Response from ${url} was not valid JSON`, {
      status: res.status,
      path,
      url,
    });
  }
}

/** True when the thrown value is a fetch abort (used to ignore cancelled requests). */
export function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

/** Fetches every product from `GET /products`. */
export function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  return get<Product[]>("/products", signal);
}

/** Fetches the products of a single category from `GET /products/category/{category}`. */
export function fetchProductsByCategory(
  category: string,
  signal?: AbortSignal,
): Promise<Product[]> {
  return get<Product[]>(`/products/category/${encodeURIComponent(category)}`, signal);
}

/** Fetches the list of category names from `GET /products/categories`. */
export function fetchCategories(signal?: AbortSignal): Promise<ProductCategories> {
  return get<ProductCategories>("/products/categories", signal);
}
