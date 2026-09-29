// Shared domain types for the electronics e-commerce storefront.
//
// These types mirror the design's Data Models section exactly. All models are
// plain TypeScript types populated from a static Mock_Data module; there is no
// persistence and no runtime mutation of the catalog.

/** A single product specification rendered as a name/value pair. */
export interface Specification {
  name: string; // e.g. "Screen size"
  value: string; // e.g. "6.1 inches"
}

/** A catalog product. */
export interface Product {
  id: string; // unique, used in the detail route
  name: string;
  category: string; // exact-match key for Category_Filter
  priceMinorUnits: number; // integer minor units (e.g. cents) to avoid float rounding
  currencySymbol: string; // e.g. "$"
  imageUrl: string;
  imageAlt: string; // non-empty descriptive alt text identifying the product
  description: string;
  specifications: Specification[]; // may be empty
}

/** Store information shown in the Navigation_Bar and contact section. */
export interface StoreInfo {
  name: string; // shown in Navigation_Bar
  logoUrl?: string;
  contactEmail?: string; // at least one of contactEmail / address required
  address?: string;
}

/** Shape of the static Mock_Data module. */
export interface MockData {
  store: StoreInfo;
  products: Product[];
}

/** Raw values collected by the Contact_Form. */
export interface ContactValues {
  name: string;
  email: string;
  message: string;
}

/** Result of validating the Contact_Form inputs. */
export interface ValidationResult {
  valid: boolean;
  fieldErrors: {
    name?: string;
    email?: string;
    message?: string;
  };
}
