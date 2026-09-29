# Design Document

## Overview

This document describes the design for the front-end presentation of an electronics e-commerce storefront. The scope is strictly the user interface and user experience: layout and navigation, product catalog display, product detail presentation, category filtering and search, a contact form with validation, and responsive/accessible presentation. Backend services, payment processing, order management, inventory persistence, and real transactions are out of scope. All product and category information is supplied as static Mock_Data at build time.

The design separates the storefront into two clear layers:

- A **presentation layer** of React components that render the UI, handle layout, responsiveness, and accessibility.
- A **domain logic layer** of pure functions that perform filtering, search matching, input validation, and value formatting.

This separation is deliberate. The pure domain functions carry the behavior that must be correct across a large space of inputs (which product matches a query, whether an email is valid, how a price is formatted). Isolating them from React makes them directly unit- and property-testable without a DOM, and keeps the components thin and focused on rendering.

### Technology Choices

The design targets a standard client-side single-page application. The reference stack is:

- **React** with **TypeScript** for the component layer and type-safe domain models.
- **Vite** as the build tool and dev server.
- **React Router** for client-side navigation between the Catalog and Contact sections and product detail routes, enabling the "within 1 second / 2 seconds" navigation targets since transitions are local route swaps with no network round trip.
- **CSS Modules** (or an equivalent scoped-CSS approach) with a small set of design tokens for color, spacing, and typography, which centralizes the contrast-ratio guarantees required by Requirement 6.

These are reference choices to make the design concrete. The architecture (thin components over a pure domain layer, mock data as the single source) does not depend on the specific libraries; another SPA framework could host the same domain layer.

### Design Principles

- **Mock data is the single source of truth.** Every list, filter option, and detail view is derived from one in-memory product collection. There is no network layer.
- **Derived state, not duplicated state.** The visible catalog is always computed from `(allProducts, selectedCategory, searchText)` rather than stored separately, so filtering and search cannot drift out of sync.
- **Accessibility is a design token concern, not a per-component afterthought.** Contrast ratios, focus indicators, and alt text are enforced through shared tokens and component contracts.

## Architecture

### High-Level Structure

The storefront is a single-page application with three primary views reached through client-side routing, all sharing a persistent Navigation_Bar and layout shell.

```mermaid
graph TD
    App[App Shell] --> Nav[Navigation_Bar]
    App --> Router[Client Router]
    Router --> Catalog[Catalog View]
    Router --> Detail[Product Detail View]
    Router --> Contact[Contact View]

    Catalog --> CategoryFilter[Category_Filter]
    Catalog --> SearchControl[Search_Control]
    Catalog --> Grid[Product Grid]
    Grid --> Card[Product_Card]

    Contact --> Form[Contact_Form]
    Contact --> Details[Store Contact Details]

    Catalog -. reads .-> Domain[Domain Logic Layer]
    Detail -. reads .-> Domain
    Form -. reads .-> Domain
    Domain -. reads .-> Mock[(Mock_Data)]
```

### Layered View

```mermaid
graph LR
    subgraph Presentation
        A[Components + Layout + Styling]
    end
    subgraph Domain
        B[filterProducts]
        C[matchesSearch]
        D[validateContactForm]
        E[formatPrice / truncateName]
    end
    subgraph Data
        F[(Mock_Data: products + categories)]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    B --> F
    C --> F
```

The presentation layer never filters, validates, or formats inline. It calls the domain layer and renders the result. This keeps all testable behavior in pure functions.

### Routing and Navigation

| Route | View | Navigation source |
|-------|------|-------------------|
| `/` | Catalog_View | Catalog link, store name/logo |
| `/product/:id` | Product_Detail_View | Selecting a Product_Card |
| `/contact` | Contact view (Contact_Form + store details) | Contact link |

The Navigation_Bar is rendered by the App shell outside the router outlet so it persists across every route and is visible at the top of the viewport on initial load (Requirement 1.1). The active link is derived from the current route so the selected destination is always visually indicated (Requirement 1.3). Because route changes are local, the display of a target section is effectively immediate, satisfying the 1-second and 2-second targets in Requirements 1.3 and 3.1.

If a route cannot resolve to a valid view (for example a product detail route whose `id` has no matching entry in the Mock_Data), the corresponding view renders an unavailable-state message and offers a control back to the catalog (Requirements 1.4, 3.2), rather than leaving the Visitor on a blank screen.

### Responsive Strategy

Layout responds to three viewport bands, unified so the catalog grid and the navigation menu agree on breakpoints:

| Viewport width | Catalog columns | Navigation |
|----------------|-----------------|------------|
| ≤ 768px | 1 column | Collapsible menu, collapsed by default |
| > 768px and ≤ 1024px | ≥ 2 columns | Inline links |
| > 1024px | 3–5 columns | Inline links |

These bands are implemented with CSS media queries driven by shared breakpoint tokens (768px, 1024px), so Requirements 2.3, 2.4, 6.1, 6.2, 6.3, and 1.6 are governed by one consistent set of thresholds. The catalog grid uses a responsive column count constrained to the ranges the requirements specify (minimum and maximum columns per band).

## Components and Interfaces

### Component Tree and Responsibilities

**App Shell (`App`)**
- Hosts the persistent Navigation_Bar and the router outlet.
- Provides the design-token theme (colors, spacing, typography) to all descendants.

**Navigation_Bar (`NavigationBar`)**
- Renders the store name/logo (links to Catalog_View), exactly one Catalog link, and exactly one Contact link, each with a text label (Requirements 1.2, 1.5).
- Highlights the active link based on current route (Requirement 1.3).
- At viewport ≤ 768px, collapses links into a menu control that is collapsed by default and expands on activation (Requirement 1.6).

**Catalog_View (`CatalogView`)**
- Owns the transient UI state `selectedCategory` and `searchText`.
- Derives the visible product list by calling `filterProducts(allProducts, selectedCategory, searchText)` on every render.
- Renders the Category_Filter, the Search_Control, and the product grid.
- Renders an empty-state message when the derived list is empty, keeping the filter and search controls available (Requirements 2.5, 4.8).

**Category_Filter (`CategoryFilter`)**
- Renders an "All" option plus one option per distinct category in the Mock_Data (Requirement 4.1).
- Defaults to "All" (Requirement 4.2).
- Emits the selected category to the Catalog_View.

**Search_Control (`SearchControl`)**
- A text input bounded to 0–100 characters (Requirement 4.5).
- Emits the current text to the Catalog_View.

**Product grid + Product_Card (`ProductGrid`, `ProductCard`)**
- The grid arranges cards per the responsive column rules.
- Each card shows the product image (with descriptive alt text), the product name truncated to 80 characters via `truncateName`, and the price via `formatPrice` (Requirements 2.2, 6.4).
- On image load failure, the card shows a placeholder of the same dimensions; the alt text is available in place of the image (Requirements 2.6, 6.5).
- Selecting a card navigates to that product's detail route (Requirement 3.1).

**Product_Detail_View (`ProductDetailView`)**
- Reads the `:id` route param and looks up the product in the Mock_Data.
- On a match, displays image, name, price, description, and specification name/value pairs; shows a "no specifications available" message when there are none (Requirements 3.3, 3.5, 3.6).
- Falls back to a placeholder image on load failure (Requirement 3.4).
- Provides a "back to catalog" control (Requirement 3.7).
- Displays an "Add to Cart" control styled with a contrasting fill color that visually distinguishes it from every other control in the view (Requirement 3.8). This control is presentational only; no cart or transaction behavior is in scope.
- On no match, shows an unavailable message with a control back to the catalog (Requirement 3.2).

**Contact view (`ContactView`, `ContactForm`)**
- The form renders name, email, and message fields with the length bounds from Requirement 5.1.
- On submit, calls `validateContactForm(values)`; on valid input, shows a confirmation message; on invalid input, shows per-field validation messages and no confirmation (Requirements 5.2, 5.4, 5.5, 5.6).
- Retains entered values until a confirmation is shown (Requirement 5.3).
- Renders store contact details (at least a physical address or an email) adjacent to the form and visible without scrolling away from it (Requirement 5.7).

### Domain Logic Interfaces

These are the pure functions that hold the testable behavior. They take plain data and return plain data with no side effects and no dependency on React or the DOM.

```typescript
// Filtering and search
function matchesSearch(productName: string, searchText: string): boolean;
function filterProducts(
  products: Product[],
  selectedCategory: string, // "All" means no category restriction
  searchText: string
): Product[];

function distinctCategories(products: Product[]): string[]; // sorted, excludes "All"

// Formatting
function formatPrice(amountMinorUnits: number, currencySymbol: string): string; // "$1,299.00"
function truncateName(name: string, max: number): string; // max default 80

// Contact form validation
interface ContactValues {
  name: string;
  email: string;
  message: string;
}

interface ValidationResult {
  valid: boolean;
  fieldErrors: {
    name?: string;
    email?: string;
    message?: string;
  };
}

function validateContactForm(values: ContactValues): ValidationResult;
```

**Filtering semantics.** `filterProducts` applies the category restriction and the search restriction together. A product is included when (the selected category is "All" OR the product's category exactly matches the selected category) AND `matchesSearch(product.name, searchText)` is true. `matchesSearch` trims leading/trailing whitespace from `searchText`; if the trimmed text is empty it imposes no restriction (returns true); otherwise it returns true when the product name contains the trimmed text using case-insensitive comparison (Requirements 4.3, 4.4, 4.6, 4.7).

**Validation semantics.** `validateContactForm` treats a field as empty when it is empty or whitespace-only after trimming. It flags every empty required field, flags each field that exceeds its maximum length (name > 100, email > 254, message > 2000), and flags an email that does not match the pattern of a local-part, a single "@", and a domain containing at least one "." (Requirements 5.1, 5.4, 5.5, 5.6). All failing conditions are reported together rather than stopping at the first, so the Visitor sees every problem at once.

## Data Models

All models are plain TypeScript types populated from a static Mock_Data module. There is no persistence and no runtime mutation of the catalog.

```typescript
interface Specification {
  name: string;   // e.g. "Screen size"
  value: string;  // e.g. "6.1 inches"
}

interface Product {
  id: string;              // unique, used in the detail route
  name: string;
  category: string;        // exact-match key for Category_Filter
  priceMinorUnits: number; // integer minor units (e.g. cents) to avoid float rounding
  currencySymbol: string;  // e.g. "$"
  imageUrl: string;
  imageAlt: string;        // non-empty descriptive alt text identifying the product
  description: string;
  specifications: Specification[]; // may be empty
}

interface StoreInfo {
  name: string;            // shown in Navigation_Bar
  logoUrl?: string;
  contactEmail?: string;   // at least one of contactEmail / address required
  address?: string;
}

// Mock_Data module shape
interface MockData {
  store: StoreInfo;
  products: Product[];
}
```

### Model Decisions

- **Price as integer minor units.** Prices are stored as integer minor units and formatted for display by `formatPrice`. Storing money as an integer avoids binary floating-point rounding artifacts and makes the two-decimal currency formatting in Requirement 2.2 deterministic.
- **`imageAlt` is required and non-empty.** The model requires descriptive alt text on every product so Requirements 6.4 and 6.5 are satisfiable by construction; a product without alt text is invalid mock data.
- **Categories are derived, not stored separately.** The Category_Filter option list is computed from the products via `distinctCategories`, so the filter can never offer a category that no product belongs to, and cannot omit one that exists (Requirement 4.1).
- **`specifications` may be empty.** An empty array is a valid, expected state that drives the "no specifications available" message (Requirement 3.6).

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

The properties below cover the pure domain-logic layer (filtering, search, category derivation, product lookup, formatting, specification/alt-text rendering, and contact-form validation). Presentation-layer behavior (layout, responsive breakpoints, focus indicators, contrast ratios, keyboard operability, timing) is verified through example, edge-case, and snapshot tests described in the Testing Strategy rather than through property-based tests, because that behavior does not vary meaningfully across a large input space.

### Property 1: Combined category and search filtering is sound and complete

*For any* product list, any selected category, and any search text, `filterProducts` returns exactly the products for which (the selected category is "All" OR the product's category exactly equals the selected category) AND the product name, lowercased, contains the search text after trimming leading and trailing whitespace and lowercasing; every product satisfying this predicate is included and no product violating it is included, and the relative order of the input products is preserved.

**Validates: Requirements 4.3, 4.4, 4.6**

### Property 2: Empty or whitespace-only search imposes no name restriction

*For any* product name and any search text that is empty or consists only of whitespace, `matchesSearch(name, searchText)` returns true, so a filter with such search text reduces to the category restriction alone.

**Validates: Requirements 4.7**

### Property 3: Category options are exactly the distinct product categories plus "All"

*For any* product list, the set of options produced for the Category_Filter equals the set of distinct product categories present in the list together with the single "All" option, containing no category absent from the products and omitting no category present in the products.

**Validates: Requirements 4.1**

### Property 4: Product lookup by id is exact

*For any* product list and any id, the detail lookup returns the product whose id equals the given id when such a product exists and is unique, and returns a not-found result when no product has that id.

**Validates: Requirements 3.2**

### Property 5: The catalog page renders at most 60 cards

*For any* product list, the number of Product_Card components selected for a single catalog page equals the minimum of the number of products available for that page and 60, and never exceeds 60.

**Validates: Requirements 2.1**

### Property 6: Name truncation bounds length and preserves a prefix

*For any* product name and maximum length of 80, `truncateName` returns a string whose length is at most 80, whose characters are a prefix of the original name (up to any truncation indicator), and which equals the original name unchanged when the original length is 80 or fewer.

**Validates: Requirements 2.2**

### Property 7: Price formatting is well-formed currency

*For any* non-negative integer price in minor units and any currency symbol, `formatPrice` returns a string that begins with the currency symbol and contains the amount with exactly two digits after the decimal separator.

**Validates: Requirements 2.2**

### Property 8: Every specification entry is rendered as a name/value pair

*For any* product whose specifications list is non-empty, the Product_Detail_View output contains the name and the value of every specification entry in that list.

**Validates: Requirements 3.5**

### Property 9: Every product image has non-empty descriptive alternative text

*For any* product list, every product image rendered by the storefront has non-empty alternative text that identifies the product it depicts.

**Validates: Requirements 6.4**

### Property 10: Empty or whitespace-only required fields are each flagged

*For any* contact form input in which one or more of the name, email, or message fields is empty or contains only whitespace, `validateContactForm` returns `valid = false` and includes a field error for each such empty field.

**Validates: Requirements 5.4**

### Property 11: Malformed email addresses are rejected and well-formed ones are accepted on pattern grounds

*For any* email string that does not consist of a non-empty local part, exactly one "@" symbol, and a domain containing at least one "." separator, `validateContactForm` includes an email format error; and *for any* email of the form `local@domain.tld` within the allowed length, `validateContactForm` includes no email format error.

**Validates: Requirements 5.5**

### Property 12: Overlength fields are each flagged

*For any* contact form input in which the name exceeds 100 characters, the email exceeds 254 characters, or the message exceeds 2000 characters, `validateContactForm` returns `valid = false` and includes a length error for each field that exceeds its maximum.

**Validates: Requirements 5.1, 5.6**

## Error Handling

Because there is no backend, "errors" in this design are missing-data, invalid-input, and asset-load-failure conditions handled entirely in the front end.

| Condition | Handling | Requirement |
|-----------|----------|-------------|
| Navigation target section cannot be displayed | Retain the current section; render an "section unavailable" message rather than a blank view | 1.4 |
| Catalog has zero products | Render an empty-state message; render no Product_Card | 2.5 |
| Product image fails to load (catalog) | Swap in a placeholder image of the same dimensions; alt text remains available | 2.6, 6.5 |
| Product detail id has no matching product | Render an "product unavailable" message with a control back to the catalog | 3.2 |
| Product image fails to load (detail) | Swap in a placeholder image | 3.4 |
| Product has no specifications | Render a "no specifications available" message | 3.6 |
| Filter + search match no products | Render an empty-state message; keep Category_Filter and Search_Control available | 4.8 |
| Contact field empty/whitespace-only | Per-field validation message; suppress confirmation | 5.4 |
| Contact email malformed | Email-format validation message; suppress confirmation | 5.5 |
| Contact field overlength | Per-field length validation message | 5.6 |

Handling principles:
- **Image load failures are handled at the component level** via the image `onError` event, which sets a fallback placeholder while preserving the reserved layout dimensions so the grid does not reflow (2.6, 3.4, 6.5).
- **Validation reports all failures together.** `validateContactForm` accumulates every field error in one pass so the Visitor sees the complete set of problems, and the form never shows a confirmation while any error stands (5.4, 5.5, 5.6).
- **Empty and no-match states keep controls live.** Empty-state messages never remove the filter, search, or navigation controls, so the Visitor can always adjust criteria or move on (4.8, 2.5).

## Testing Strategy

The strategy uses two complementary layers, matching the architecture split.

### Property-Based Tests (domain logic layer)

Property-based testing applies to the pure domain functions, which have clear input/output behavior and universal properties across a large input space (product lists, arbitrary names, arbitrary contact inputs, arbitrary emails).

- **Library:** a mature property-based testing library for the target language will be used rather than a hand-rolled generator. For the TypeScript reference stack this is `fast-check`, run under the project's test runner (e.g. Vitest). The library is not reimplemented.
- **Iterations:** each property-based test runs a minimum of 100 generated cases.
- **Traceability tag:** each property-based test carries a comment tag in the form **Feature: electronics-ecommerce-design, Property {number}: {property_text}** referencing the corresponding property in this document.
- **One test per property:** each of Properties 1–12 is implemented by a single property-based test.
- **Generators:** custom generators produce valid `Product[]` collections (including empty lists, shared categories, long names, and empty specification lists), arbitrary search strings (including whitespace-only and mixed-case), and contact inputs spanning the field-length boundaries and malformed/well-formed email shapes, so the generators themselves exercise the relevant edge cases (empty catalog, whitespace search, boundary lengths).

Mapping of properties to domain functions:

| Property | Function under test |
|----------|--------------------|
| 1, 2 | `filterProducts`, `matchesSearch` |
| 3 | `distinctCategories` |
| 4 | product lookup by id |
| 5 | catalog page selection (pagination cap) |
| 6 | `truncateName` |
| 7 | `formatPrice` |
| 8 | Product_Detail_View spec rendering (over spec data) |
| 9 | product image rendering (over product data) |
| 10, 12 | `validateContactForm` (emptiness, length) |
| 11 | `validateContactForm` (email pattern) |

### Unit, Example, Edge-Case, and Snapshot Tests (presentation layer)

Example-based and snapshot tests cover behavior that does not vary meaningfully with input and is therefore not suited to PBT: layout, responsive breakpoints, routing/interaction, timing, focus indicators, contrast ratios, and keyboard operability. These tests focus on specific examples, integration points, and edge/error conditions rather than exhaustive input coverage.

- **Navigation (Req 1):** render the App shell and assert the Navigation_Bar is present and top-anchored across routes (1.1); assert exactly one Catalog link and one Contact link with text labels (1.2); interaction tests for link selection, active highlighting, and store-name/logo returning to the catalog (1.3, 1.5); edge-case test for an unresolvable section showing the unavailable message (1.4); viewport ≤ 768px test for the collapsible menu collapsed-by-default and expand-on-activate (1.6).
- **Catalog layout (Req 2, 6):** responsive tests at the ≤ 768px, 768–1024px, and > 1024px bands asserting the required column counts (2.3, 2.4, 6.1, 6.2, 6.3); empty-catalog edge case (2.5); image-onError placeholder edge case with dimension preservation (2.6).
- **Product detail (Req 3):** render tests asserting image, name, price, and description appear (3.3); interaction test for card selection navigating to the detail view (3.1); edge cases for unknown id (3.2), image failure (3.4), and empty specifications (3.6); presence of the back-to-catalog control (3.7); snapshot/style assertion that the "Add to Cart" control has the distinguishing contrasting fill (3.8).
- **Filter and search UI (Req 4):** initial-state test that the filter defaults to "All" and all products show (4.2); Search_Control length-bound example at 0 and 100 characters (4.5); empty-result edge case asserting the empty-state message with filter and search still present (4.8). The underlying filtering correctness is covered by Properties 1–3.
- **Contact form UI (Req 5):** valid-submission test asserting the confirmation message appears (5.2); value-retention test across submit until confirmation (5.3); field length-boundary edge cases at each field's min/max (5.1); adjacency/visibility test for store contact details next to the form (5.7). The underlying validation correctness is covered by Properties 10–12.
- **Accessibility (Req 6):** image-failure edge case asserting alt text is presented in place of the image (6.5); computed contrast-ratio assertions over the defined text/background and focus-indicator design tokens (6.6, 6.7); keyboard-navigation interaction test tabbing through every interactive control to confirm reachability and operability (6.8). An automated accessibility linter (e.g. axe) is run against rendered views as a supporting check. Full WCAG conformance additionally requires manual testing with assistive technologies and expert review, which is outside automated coverage.

### Coverage Summary

Every acceptance criterion maps to at least one test: filtering/search, category derivation, lookup, pagination, formatting, spec/alt rendering, and validation criteria are covered by Properties 1–12; layout, responsive, routing, timing, presentation, and accessibility criteria are covered by the example, edge-case, and snapshot tests above.
