// Pure filtering and search functions for the product catalog.
//
// These functions hold behavior that must be correct across a large input
// space (which product matches a query, which products a category admits).
// They take plain data and return plain data with no side effects and no
// dependency on React or the DOM, so they are directly unit- and
// property-testable.

import type { Product } from "./types";

/** Category value representing no category restriction. */
export const ALL_CATEGORY = "All";

/**
 * Returns true when `searchText` imposes no name restriction (empty after
 * trimming) or when `productName` contains the trimmed search text using a
 * case-insensitive comparison.
 *
 * Requirements: 4.6, 4.7
 */
export function matchesSearch(productName: string, searchText: string): boolean {
  const trimmed = searchText.trim();
  if (trimmed === "") {
    return true;
  }
  return productName.toLowerCase().includes(trimmed.toLowerCase());
}

/**
 * Returns the products that satisfy both the category restriction and the
 * search restriction, preserving the relative order of the input products.
 *
 * A product is included when:
 *   (selectedCategory === "All" OR product.category exactly equals
 *    selectedCategory)
 *   AND matchesSearch(product.name, searchText) is true.
 *
 * Requirements: 4.3, 4.4, 4.6, 4.7
 */
export function filterProducts(
  products: Product[],
  selectedCategory: string,
  searchText: string,
): Product[] {
  return products.filter(
    (product) =>
      (selectedCategory === ALL_CATEGORY ||
        product.category === selectedCategory) &&
      matchesSearch(product.name, searchText),
  );
}
