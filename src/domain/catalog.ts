// Catalog domain logic: product lookup by id and catalog page selection.
//
// These are pure functions with no dependency on React or the DOM. They hold
// the testable behavior for product detail lookup (Requirement 3.2) and the
// per-page Product_Card cap (Requirement 2.1).

import type { Product } from "./types";

/**
 * The maximum number of Product_Card components displayed on a single catalog
 * page (Requirement 2.1).
 */
export const DEFAULT_PAGE_SIZE = 60;

/** Result of looking up a product by id. */
export type ProductLookupResult =
  | { found: true; product: Product }
  | { found: false };

/**
 * Look up a product by its exact id.
 *
 * Returns `{ found: true, product }` for the product whose `id` equals the
 * given id, or `{ found: false }` when no product matches. Ids are assumed
 * unique across the catalog (per the data model); the first exact match is
 * returned.
 *
 * Requirement 3.2: the Product_Detail_View resolves the selected product by id
 * and must distinguish a match from a not-found result.
 */
export function findProductById(
  products: Product[],
  id: string,
): ProductLookupResult {
  const product = products.find((p) => p.id === id);
  return product ? { found: true, product } : { found: false };
}

/**
 * Select the products shown on a single catalog page.
 *
 * Returns at most `pageSize` products (default 60), preserving input order.
 * When fewer than `pageSize` products are available, all of them are returned.
 *
 * Requirement 2.1: a catalog page displays one Product_Card per product, up to
 * a maximum of 60 per page.
 */
export function selectPage(
  products: Product[],
  pageSize: number = DEFAULT_PAGE_SIZE,
): Product[] {
  const cap = Math.max(0, pageSize);
  return products.slice(0, cap);
}
