/**
 * Domain types mirroring the Fake Store API payloads.
 *
 * - `GET /products`          -> `Product[]`
 * - `GET /products/categories` -> `string[]`
 */

/** Rating summary nested inside a product payload. */
export interface ProductRating {
  /** Average score, e.g. `4.1`. */
  rate: number;
  /** Number of submitted ratings. */
  count: number;
}

/** A single product as returned by `GET /products`. */
export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  /** Absolute URL of the product photo (hosted on fakestoreapi.com). */
  image: string;
  rating: ProductRating;
}

/** A category name as returned by `GET /products/categories`. */
export type ProductCategory = string;

/** Response shape of `GET /products/categories`. */
export type ProductCategories = ProductCategory[];
