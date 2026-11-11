// Property-based tests for the pure catalog filtering domain.
//
// Feature: electronics-ecommerce-design, Property 1: Combined category and
// search filtering is sound and complete

import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { filterProducts, matchesSearch, ALL_CATEGORY } from './filtering';
import { categoryFilterOptions } from './categories';
import type { Product } from './types';

// A small, fixed pool of category keys keeps generated products, category
// selections, and search text overlapping enough that the combined predicate
// exercises real matches (not just the trivially-empty result set).
const CATEGORIES = ['Phones', 'Laptops', 'Audio', 'Cameras'] as const;

// Product names are drawn so search text frequently hits and misses. Mixing
// case here (together with mixed-case/whitespace search text) exercises the
// case-insensitive, trim-based matching contract.
const NAME_TOKENS = ['Pro', 'pro', 'Max', 'Air', 'X', 'Ultra', 'mini', ' '];

const nameArb = fc
  .array(fc.constantFrom(...NAME_TOKENS), { minLength: 1, maxLength: 4 })
  .map((tokens) => tokens.join(''));

const productArb: fc.Arbitrary<Product> = fc.record({
  id: fc.uuid(),
  name: nameArb,
  category: fc.constantFrom(...CATEGORIES),
  priceMinorUnits: fc.integer({ min: 0, max: 500000 }),
  currencySymbol: fc.constant('$'),
  imageUrl: fc.constant('https://example.test/img.png'),
  imageAlt: fc.string({ minLength: 1 }),
  description: fc.string(),
  specifications: fc.constant([]),
});

// Category selections include "All" and each concrete category so both the
// "no restriction" and "exact match" branches (Requirements 4.3, 4.4) are hit.
const categorySelectionArb = fc.constantFrom(ALL_CATEGORY, ...CATEGORIES);

// Search text spans empty, pure-whitespace, mixed-case, and partial-token
// values so trimming and case-insensitivity (Requirement 4.6) are exercised.
const searchTextArb = fc.oneof(
  fc.constant(''),
  fc.constant('   '),
  fc.constantFrom('pro', 'PRO', ' Pro ', 'MAX', 'ultra', 'zzz', 'mini'),
  fc.string(),
);

describe('filterProducts — Property 1: combined filtering is sound and complete', () => {
  it('returns exactly the predicate set in preserved input order', () => {
    fc.assert(
      fc.property(
        fc.array(productArb, { maxLength: 20 }),
        categorySelectionArb,
        searchTextArb,
        (products, selectedCategory, searchText) => {
          const actual = filterProducts(products, selectedCategory, searchText);

          // Independently compute the expected set by walking the input in
          // order and applying the design predicate directly. Building it this
          // way asserts both soundness/completeness AND order preservation in
          // a single comparison.
          const normalizedSearch = searchText.trim().toLowerCase();
          const expected = products.filter((product) => {
            const categoryOk =
              selectedCategory === ALL_CATEGORY ||
              product.category === selectedCategory;
            const searchOk =
              normalizedSearch === '' ||
              product.name.toLowerCase().includes(normalizedSearch);
            return categoryOk && searchOk;
          });

          // Reference equality is meaningful: filterProducts must return the
          // same product objects, in the same relative order, with none added
          // or dropped.
          expect(actual).toEqual(expected);
          expect(actual.length).toBe(expected.length);
          for (let i = 0; i < expected.length; i++) {
            expect(actual[i]).toBe(expected[i]);
          }
        },
      ),
      { numRuns: 100 },
    );
  });
});

// Feature: electronics-ecommerce-design, Property 2: Empty or whitespace-only
// search imposes no name restriction

// Whitespace characters that, alone or combined, must trim away to an empty
// string: ASCII space, tab, newline, carriage return, vertical tab, form feed.
const WHITESPACE_CHARS = [' ', '\t', '\n', '\r', '\v', '\f'];

// Search text that is either the empty string or composed solely of whitespace
// characters (spaces, tabs, newlines, and mixes thereof).
const blankSearchArb = fc.oneof(
  fc.constant(''),
  fc
    .array(fc.constantFrom(...WHITESPACE_CHARS), { minLength: 1, maxLength: 8 })
    .map((chars) => chars.join('')),
);

describe('matchesSearch — Property 2: empty/whitespace search imposes no name restriction', () => {
  it('returns true for any product name when search text is empty or whitespace-only', () => {
    fc.assert(
      fc.property(fc.string(), blankSearchArb, (productName, searchText) => {
        // Guard the generator's own contract: the search text must genuinely
        // reduce to nothing after trimming, so the assertion below reflects
        // the property and not an accidentally non-blank input.
        expect(searchText.trim()).toBe('');
        expect(matchesSearch(productName, searchText)).toBe(true);
      }),
      { numRuns: 100 },
    );
  });
});

// Feature: electronics-ecommerce-design, Property 3: Category options are
// exactly the distinct product categories plus "All"

// Category pool deliberately small (shared categories across products) and
// includes the reserved literal "All" so it can't produce a duplicate option.
const categoryPoolArb = fc.constantFrom(
  'Phones',
  'Laptops',
  'Audio',
  'Cameras',
  'Wearables',
  'All',
);

const productWithCategoryArb: fc.Arbitrary<Product> = productArb.chain(
  (product) =>
    categoryPoolArb.map((category) => ({ ...product, category })),
);

describe('categoryFilterOptions — Property 3: options are distinct categories plus "All"', () => {
  it('equals the distinct product categories ∪ {"All"} with no extras, omissions, or duplicates', () => {
    // **Validates: Requirements 4.1**
    fc.assert(
      fc.property(
        fc.array(productWithCategoryArb, { maxLength: 30 }),
        (products) => {
          const options = categoryFilterOptions(products);

          const expected = new Set<string>(products.map((p) => p.category));
          expected.add(ALL_CATEGORY);

          // No omissions or extras.
          expect(new Set(options)).toEqual(expected);
          // No duplicates: exactly one "All" and each category once.
          expect(options.length).toBe(expected.size);
          expect(options.filter((o) => o === ALL_CATEGORY)).toHaveLength(1);
        },
      ),
      { numRuns: 100 },
    );
  });
});
