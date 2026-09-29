// Category derivation for the Category_Filter.
//
// Categories are derived from the product list rather than stored separately,
// so the filter can never offer a category that no product belongs to, and
// cannot omit one that exists (Requirement 4.1). See the design's
// "Categories are derived, not stored separately" model decision.

import type { Product } from "./types";

/**
 * The reserved option that represents no category restriction. Selecting it
 * removes the category filter and shows every product.
 */
export const ALL_CATEGORY = "All";

/**
 * Returns the sorted, distinct set of categories present in the products,
 * excluding the reserved "All" option.
 *
 * Any literal "All" category value present on a product is treated as the
 * reserved option and excluded, so it can never appear twice in the option
 * list produced by {@link categoryFilterOptions}.
 *
 * @param products the catalog products to derive categories from
 * @returns distinct category names in ascending lexicographic order
 */
export function distinctCategories(products: Product[]): string[] {
  const unique = new Set<string>();
  for (const product of products) {
    if (product.category !== ALL_CATEGORY) {
      unique.add(product.category);
    }
  }
  return Array.from(unique).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

/**
 * Produces the full Category_Filter option list: the single "All" option
 * followed by the sorted distinct product categories (Requirement 4.1).
 *
 * @param products the catalog products to derive category options from
 * @returns the "All" option plus every distinct product category, in order
 */
export function categoryFilterOptions(products: Product[]): string[] {
  return [ALL_CATEGORY, ...distinctCategories(products)];
}
