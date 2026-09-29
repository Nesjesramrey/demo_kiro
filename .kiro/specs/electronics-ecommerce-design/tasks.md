# Implementation Plan: Electronics E-commerce Storefront (Front-End)

## Overview

This plan implements the front-end storefront incrementally, following the design's two-layer architecture. The pure domain-logic layer (filtering, search, category derivation, product lookup, formatting, validation) is built and property-tested first, because it holds all the behavior that must be correct across a large input space. The thin React presentation layer is then built on top of it and wired together route by route.

The reference stack is React + TypeScript, Vite, React Router, scoped CSS with design tokens, Vitest as the test runner, and fast-check for property-based tests. Mock data is the single source of truth; there is no network layer.

Each task builds on the previous ones and ends with wiring things together so no code is left orphaned. Property-based test sub-tasks carry the traceability tag `Feature: electronics-ecommerce-design, Property {n}: {property_text}` and each runs a minimum of 100 generated cases.

## Tasks

- [x] 1. Scaffold the project and shared foundations
  - [x] 1.1 Initialize the Vite React + TypeScript project and test tooling
    - Create the Vite React + TypeScript app skeleton (`index.html`, `src/main.tsx`, `src/App.tsx` placeholder, `tsconfig`, `vite.config.ts`).
    - Add and configure React Router, Vitest, `@testing-library/react`, `jsdom`, and `fast-check` as dev dependencies.
    - Configure Vitest (jsdom environment, globals) so both domain unit/property tests and component tests can run.
    - _Requirements: (foundation for all)_

  - [x] 1.2 Define shared domain types and design tokens
    - Create `src/domain/types.ts` with `Specification`, `Product`, `StoreInfo`, `MockData`, `ContactValues`, and `ValidationResult` types exactly as defined in the design's Data Models.
    - Create `src/styles/tokens.css` (or a tokens module) defining color, spacing, typography, and breakpoint tokens (768px, 1024px), including text/background and focus-indicator colors chosen to meet the contrast ratios in Requirements 6.6 and 6.7.
    - _Requirements: 6.6, 6.7_

- [x] 2. Implement filtering, search, and category derivation (domain)
  - [x] 2.1 Implement `matchesSearch` and `filterProducts`
    - In `src/domain/filtering.ts`, implement `matchesSearch(productName, searchText)`: trim `searchText`; return true when trimmed text is empty, otherwise case-insensitive substring match against the product name.
    - Implement `filterProducts(products, selectedCategory, searchText)`: include a product when (`selectedCategory === "All"` OR category exactly matches) AND `matchesSearch` is true; preserve input order.
    - _Requirements: 4.3, 4.4, 4.6, 4.7_

  - [x] 2.2 Write property test for combined filtering
    - **Property 1: Combined category and search filtering is sound and complete**
    - Tag: `Feature: electronics-ecommerce-design, Property 1`
    - Generate arbitrary `Product[]`, category selections, and search text; assert the returned set exactly equals the predicate set and input order is preserved.
    - **Validates: Requirements 4.3, 4.4, 4.6**

  - [x] 2.3 Write property test for empty/whitespace search
    - **Property 2: Empty or whitespace-only search imposes no name restriction**
    - Tag: `Feature: electronics-ecommerce-design, Property 2`
    - Generate arbitrary names and whitespace-only/empty search strings; assert `matchesSearch` returns true.
    - **Validates: Requirements 4.7**

  - [x] 2.4 Implement `distinctCategories`
    - In `src/domain/filtering.ts`, implement `distinctCategories(products)` returning the sorted distinct categories, excluding "All".
    - Provide a helper that produces the Category_Filter option list (distinct categories plus the single "All" option).
    - _Requirements: 4.1_

  - [ ]* 2.5 Write property test for category options
    - **Property 3: Category options are exactly the distinct product categories plus "All"**
    - Tag: `Feature: electronics-ecommerce-design, Property 3`
    - Generate arbitrary `Product[]` (including shared categories); assert the option set equals distinct categories ∪ {"All"} with no extras or omissions.
    - **Validates: Requirements 4.1**

- [x] 3. Implement lookup, formatting, and pagination (domain)
  - [x] 3.1 Implement product lookup and page selection
    - In `src/domain/catalog.ts`, implement `findProductById(products, id)` returning the matching product or a not-found result.
    - Implement `selectPage(products, pageSize = 60)` (or equivalent) returning at most 60 products for a catalog page.
    - _Requirements: 3.2, 2.1_

  - [ ]* 3.2 Write property test for product lookup
    - **Property 4: Product lookup by id is exact**
    - Tag: `Feature: electronics-ecommerce-design, Property 4`
    - Generate arbitrary `Product[]` with unique ids and arbitrary query ids; assert the correct product is returned when present and a not-found result otherwise.
    - **Validates: Requirements 3.2**

  - [ ]* 3.3 Write property test for page cap
    - **Property 5: The catalog page renders at most 60 cards**
    - Tag: `Feature: electronics-ecommerce-design, Property 5`
    - Generate arbitrary `Product[]`; assert selected count equals `min(available, 60)` and never exceeds 60.
    - **Validates: Requirements 2.1**

  - [x] 3.4 Implement `truncateName` and `formatPrice`
    - In `src/domain/format.ts`, implement `truncateName(name, max = 80)` returning a prefix no longer than `max`, unchanged when already within `max`.
    - Implement `formatPrice(amountMinorUnits, currencySymbol)` returning a string beginning with the symbol and exactly two decimal places (e.g. `$1,299.00`).
    - _Requirements: 2.2_

  - [ ]* 3.5 Write property test for name truncation
    - **Property 6: Name truncation bounds length and preserves a prefix**
    - Tag: `Feature: electronics-ecommerce-design, Property 6`
    - Generate arbitrary names; assert length ≤ 80, output is a prefix of the original, and equals the original when length ≤ 80.
    - **Validates: Requirements 2.2**

  - [ ]* 3.6 Write property test for price formatting
    - **Property 7: Price formatting is well-formed currency**
    - Tag: `Feature: electronics-ecommerce-design, Property 7`
    - Generate arbitrary non-negative integer minor units and currency symbols; assert output starts with the symbol and has exactly two digits after the decimal separator.
    - **Validates: Requirements 2.2**

- [x] 4. Implement contact form validation (domain)
  - [x] 4.1 Implement `validateContactForm`
    - In `src/domain/validation.ts`, implement `validateContactForm(values)`: treat empty/whitespace-only fields as empty; flag each empty required field; flag fields over max length (name > 100, email > 254, message > 2000); flag emails not matching non-empty local-part + single "@" + domain with at least one "."; accumulate all failures in one pass.
    - _Requirements: 5.1, 5.4, 5.5, 5.6_

  - [ ]* 4.2 Write property test for empty/whitespace required fields
    - **Property 10: Empty or whitespace-only required fields are each flagged**
    - Tag: `Feature: electronics-ecommerce-design, Property 10`
    - Generate inputs with one or more empty/whitespace fields; assert `valid = false` and a field error for each empty field.
    - **Validates: Requirements 5.4**

  - [ ]* 4.3 Write property test for email pattern
    - **Property 11: Malformed emails rejected, well-formed accepted on pattern grounds**
    - Tag: `Feature: electronics-ecommerce-design, Property 11`
    - Generate malformed emails (missing "@", extra "@", no dot in domain, empty local part) and well-formed `local@domain.tld` within length; assert email format error present/absent respectively.
    - **Validates: Requirements 5.5**

  - [ ]* 4.4 Write property test for overlength fields
    - **Property 12: Overlength fields are each flagged**
    - Tag: `Feature: electronics-ecommerce-design, Property 12`
    - Generate inputs exceeding name/email/message maxima; assert `valid = false` and a length error for each overlength field.
    - **Validates: Requirements 5.1, 5.6**

- [x] 5. Checkpoint - domain layer complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Create mock data and property-test generators
  - [x] 6.1 Author the Mock_Data module
    - Create `src/data/mockData.ts` exporting a `MockData` value: `store` (name, at least one of email/address, optional logo) and a `products` array with multiple categories, varied prices (integer minor units), long names (> 80 chars for truncation), non-empty `imageAlt` on every product, and at least one product with an empty `specifications` array.
    - Validate at authoring time that every product has non-empty `imageAlt`.
    - _Requirements: 2.2, 3.6, 5.7, 6.4_

  - [ ]* 6.2 Add reusable fast-check generators
    - Create `src/domain/__tests__/generators.ts` with custom arbitraries for valid `Product[]` (including empty lists, shared categories, long names, empty specs), arbitrary/whitespace/mixed-case search strings, and contact inputs spanning field-length boundaries and malformed/well-formed emails.
    - Refactor existing property tests (2.2–4.4) to reuse these generators where helpful.
    - _Requirements: (test support)_

- [x] 7. Build the app shell, styling foundation, and routing
  - [x] 7.1 Implement the App shell with persistent Navigation_Bar and router
    - In `src/App.tsx`, render the persistent Navigation_Bar outside the router outlet and mount routes `/` (Catalog), `/product/:id` (Detail), `/contact` (Contact); provide design tokens to descendants.
    - Add a fallback route that renders a "section unavailable" message while retaining the shell.
    - _Requirements: 1.1, 1.4_

  - [x] 7.2 Implement `NavigationBar` with responsive collapsible menu
    - Create `src/components/NavigationBar.tsx` and its scoped CSS: store name/logo (links to `/`), exactly one Catalog link, one Contact link, each with a text label; highlight the active link from the current route; at ≤ 768px collapse links into a menu control collapsed by default that expands on activation.
    - _Requirements: 1.2, 1.3, 1.5, 1.6_

  - [ ]* 7.3 Write tests for App shell and navigation
    - Assert Navigation_Bar is present and top-anchored across routes (1.1); exactly one Catalog and one Contact link with text labels (1.2); active-link highlight and store-name/logo returning to catalog (1.3, 1.5); unresolvable section shows unavailable message (1.4); ≤ 768px collapsible menu collapsed-by-default and expand-on-activate (1.6).
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

- [x] 8. Build the catalog view with filter, search, and grid
  - [x] 8.1 Implement `ProductCard` with image fallback
    - Create `src/components/ProductCard.tsx` and scoped CSS: render image with `imageAlt`, name via `truncateName`, price via `formatPrice`; on image `onError` swap in a placeholder of the same reserved dimensions; selecting the card navigates to `/product/:id`.
    - _Requirements: 2.2, 2.6, 3.1, 6.4, 6.5_

  - [x] 8.2 Implement `ProductGrid` with responsive columns
    - Create `src/components/ProductGrid.tsx` and scoped CSS applying the responsive column rules via breakpoint tokens: 1 column at ≤ 768px, ≥ 2 columns at 768–1024px, 3–5 columns at > 1024px.
    - _Requirements: 2.3, 2.4, 6.1, 6.2, 6.3_

  - [x] 8.3 Implement `CategoryFilter` and `SearchControl`
    - Create `src/components/CategoryFilter.tsx` rendering "All" plus one option per distinct category (from `distinctCategories`), defaulting to "All", emitting selection upward.
    - Create `src/components/SearchControl.tsx` as a text input bounded to 0–100 characters, emitting current text upward.
    - _Requirements: 4.1, 4.2, 4.5_

  - [x] 8.4 Implement `CatalogView` wiring filter, search, grid, and empty states
    - Create `src/components/CatalogView.tsx`: own `selectedCategory` (default "All") and `searchText`; derive the visible list via `filterProducts` and cap via `selectPage`; render CategoryFilter, SearchControl, and ProductGrid.
    - Render an empty-state message when Mock_Data has zero products, and a distinct no-match empty-state message when the filter/search yields nothing, keeping the filter and search controls available in both cases.
    - _Requirements: 2.1, 2.5, 4.2, 4.3, 4.4, 4.6, 4.7, 4.8_

  - [ ]* 8.5 Write catalog layout, filter, and image tests
    - Responsive column-count tests at ≤ 768px, 768–1024px, and > 1024px (2.3, 2.4, 6.1, 6.2, 6.3); empty-catalog message with no cards (2.5); image `onError` placeholder with dimension preservation (2.6); filter defaults to "All" showing all products (4.2); Search_Control length bounds at 0 and 100 chars (4.5); no-match empty state with filter and search still present (4.8).
    - _Requirements: 2.3, 2.4, 2.5, 2.6, 4.2, 4.5, 4.8, 6.1, 6.2, 6.3_

  - [ ]* 8.6 Write property test for product image alt text
    - **Property 9: Every product image has non-empty descriptive alternative text**
    - Tag: `Feature: electronics-ecommerce-design, Property 9`
    - Over generated product data rendered by the card/grid, assert every product image has non-empty alt text identifying the product.
    - **Validates: Requirements 6.4**

- [x] 9. Checkpoint - catalog and navigation complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Build the product detail view
  - [x] 10.1 Implement `ProductDetailView`
    - Create `src/components/ProductDetailView.tsx`: read `:id`, look up via `findProductById`; on match render image (with `onError` placeholder), name, price (via `formatPrice`), description, and specification name/value pairs; render "no specifications available" when specs are empty; provide a back-to-catalog control; render an "Add to Cart" control styled with a contrasting fill token that distinguishes it from every other control (presentational only).
    - On no match, render a "product unavailable" message with a control back to the catalog.
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_

  - [ ]* 10.2 Write property test for specification rendering
    - **Property 8: Every specification entry is rendered as a name/value pair**
    - Tag: `Feature: electronics-ecommerce-design, Property 8`
    - Over products with non-empty specifications, assert the detail output contains the name and value of every specification entry.
    - **Validates: Requirements 3.5**

  - [ ]* 10.3 Write product detail example and edge-case tests
    - Assert image, name, price, and description render (3.3); card selection navigates to detail (3.1); unknown id shows unavailable message with back control (3.2); image failure shows placeholder (3.4); empty specs show the no-specifications message (3.6); back-to-catalog control present (3.7); snapshot/style assertion that "Add to Cart" has the distinguishing contrasting fill (3.8).
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.6, 3.7, 3.8_

- [x] 11. Build the contact view and form
  - [x] 11.1 Implement `ContactForm` and `ContactView`
    - Create `src/components/ContactForm.tsx`: render name, email, and message fields with the length bounds from Requirement 5.1; on submit call `validateContactForm`; on valid input show a confirmation message; on invalid input show per-field validation messages and no confirmation; retain entered values until a confirmation is shown.
    - Create `src/components/ContactView.tsx` rendering the form plus store contact details (at least an address or email from Mock_Data) adjacent to and visible with the form.
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7_

  - [ ]* 11.2 Write contact form example and edge-case tests
    - Valid submission shows confirmation (5.2); values retained across submit until confirmation (5.3); field length-boundary cases at each field's min/max (5.1); store contact details adjacent to and visible with the form (5.7).
    - _Requirements: 5.1, 5.2, 5.3, 5.7_

- [x] 12. Final wiring and accessibility verification
  - [x] 12.1 Wire all views into routes with Mock_Data
    - Connect CatalogView, ProductDetailView, and ContactView to their routes in `src/App.tsx`, sourcing all data from the Mock_Data module so every view renders end to end from the single source of truth.
    - _Requirements: 1.1, 2.1, 3.1, 4.2, 5.7_

  - [ ]* 12.2 Write accessibility tests
    - Image-failure edge case asserting alt text is presented in place of the image (6.5); computed contrast-ratio assertions over text/background and focus-indicator tokens (6.6, 6.7); keyboard-navigation test tabbing through every interactive control for reachability and operability (6.8); run an automated accessibility linter (e.g. axe) against rendered views.
    - _Requirements: 6.5, 6.6, 6.7, 6.8_

- [x] 13. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional test sub-tasks and can be skipped for a faster MVP; core implementation tasks are never optional.
- Each task references specific requirements for traceability; property test tasks additionally reference a property from the design document and carry the `Feature: electronics-ecommerce-design, Property {n}` tag.
- Property-based tests use fast-check under Vitest and run a minimum of 100 generated cases each; Properties 1–12 are each implemented by a single property-based test.
- Presentation-layer behavior (layout, responsive breakpoints, routing, timing, focus indicators, contrast ratios, keyboard operability) is covered by example, edge-case, and snapshot tests rather than property tests.
- Mock data is the single source of truth; there is no backend, payment, or transaction logic in scope.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2"] },
    { "id": 2, "tasks": ["2.1", "2.4", "3.1", "3.4", "4.1"] },
    { "id": 3, "tasks": ["2.2", "2.3", "2.5", "3.2", "3.3", "3.5", "3.6", "4.2", "4.3", "4.4", "6.1"] },
    { "id": 4, "tasks": ["6.2", "7.1", "7.2"] },
    { "id": 5, "tasks": ["7.3", "8.1", "8.2", "8.3"] },
    { "id": 6, "tasks": ["8.4", "10.1", "11.1"] },
    { "id": 7, "tasks": ["8.5", "8.6", "10.2", "10.3", "11.2", "12.1"] },
    { "id": 8, "tasks": ["12.2"] }
  ]
}
```
