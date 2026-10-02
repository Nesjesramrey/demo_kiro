// Static Mock_Data module: the single source of truth for the storefront.
//
// There is no backend in this phase, so every list, filter option, and detail
// view is derived from this one in-memory product collection. The data mirrors
// the design's Data Models exactly and is validated at authoring time so that
// invalid mock data (e.g. a product without descriptive alt text) fails fast
// rather than surfacing as a rendering defect.
//
// Requirements:
// - 2.2: products carry names (including long ones for truncation) and integer
//   minor-unit prices for deterministic currency formatting.
// - 3.6: at least one product has an empty specifications array to drive the
//   "no specifications available" message.
// - 5.7: the store exposes at least one of a physical address or an email.
// - 6.4: every product image has non-empty descriptive alt text.

import type { MockData, Product } from "../domain/types";

/**
 * The store information shown in the Navigation_Bar and contact section.
 *
 * Provides both an email and a physical address (Requirement 5.7 requires at
 * least one) plus an optional logo.
 */
const store: MockData["store"] = {
  name: "Voltcore Electronics",
  logoUrl: "/images/voltcore-logo.svg",
  contactEmail: "support@voltcore.example",
  address: "742 Circuit Avenue, Suite 12, Portland, OR 97205",
};

/**
 * The catalog products.
 *
 * Using Unsplash images for realistic product photos.
 */
const products: Product[] = [
  {
    id: "laptop-aurora-14",
    name: "Aurora 14 Ultrabook",
    category: "Laptops",
    priceMinorUnits: 129900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=450&fit=crop",
    imageAlt: "Aurora 14 Ultrabook shown open at a three-quarter angle",
    description:
      "A thin-and-light 14-inch ultrabook with an all-day battery and a color-accurate display for work and creative tasks.",
    specifications: [
      { name: "Screen size", value: "14 inches" },
      { name: "Processor", value: "8-core, 3.2 GHz" },
      { name: "Memory", value: "16 GB" },
      { name: "Storage", value: "512 GB SSD" },
      { name: "Weight", value: "1.29 kg" },
    ],
  },
  {
    id: "phone-nimbus-x",
    name: "Nimbus X 5G Smartphone with Titanium Frame and Adaptive 120Hz Display Extended Edition",
    category: "Smartphones",
    priceMinorUnits: 89900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=450&fit=crop",
    imageAlt: "Nimbus X smartphone standing upright with its screen illuminated",
    description:
      "A flagship 5G smartphone with a titanium frame, an adaptive 120Hz display, and a triple-camera system.",
    specifications: [
      { name: "Screen size", value: "6.7 inches" },
      { name: "Refresh rate", value: "120 Hz" },
      { name: "Storage", value: "256 GB" },
      { name: "Battery", value: "4800 mAh" },
    ],
  },
  {
    id: "headphones-echo-pro",
    name: "Echo Pro Noise-Cancelling Headphones",
    category: "Audio",
    priceMinorUnits: 24999,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=450&fit=crop",
    imageAlt: "Echo Pro over-ear headphones in matte black",
    description:
      "Over-ear wireless headphones with active noise cancellation and up to 30 hours of playback per charge.",
    specifications: [
      { name: "Type", value: "Over-ear, closed-back" },
      { name: "Battery life", value: "30 hours" },
      { name: "Connectivity", value: "Bluetooth 5.3" },
    ],
  },
  {
    id: "watch-pulse-2",
    name: "Pulse 2 Fitness Smartwatch",
    category: "Wearables",
    priceMinorUnits: 19900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=450&fit=crop",
    imageAlt: "Pulse 2 smartwatch displaying a heart-rate reading",
    description:
      "A lightweight fitness smartwatch with continuous heart-rate tracking, GPS, and a five-day battery.",
    specifications: [
      { name: "Display", value: "1.4-inch AMOLED" },
      { name: "Water resistance", value: "5 ATM" },
      { name: "Battery", value: "5 days typical use" },
    ],
  },
  {
    id: "monitor-vista-27",
    name: "Vista 27 4K Monitor",
    category: "Monitors",
    priceMinorUnits: 44900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=450&fit=crop",
    imageAlt: "Vista 27 4K monitor on a slim desk stand",
    description:
      "A 27-inch 4K IPS monitor with wide color coverage and adjustable ergonomic stand for productivity and creative work.",
    specifications: [
      { name: "Resolution", value: "3840 x 2160" },
      { name: "Panel", value: "IPS" },
      { name: "Refresh rate", value: "60 Hz" },
    ],
  },
  {
    id: "keyboard-tactile-75",
    name: "Tactile 75 Mechanical Keyboard",
    category: "Accessories",
    priceMinorUnits: 12900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=450&fit=crop",
    imageAlt: "Tactile 75 compact mechanical keyboard with backlit keys",
    description:
      "A 75% layout mechanical keyboard with hot-swappable tactile switches and per-key backlighting.",
    // Intentionally empty to exercise the "no specifications available" state
    // (Requirement 3.6).
    specifications: [],
  },
  {
    id: "tablet-canvas-11",
    name: "Canvas 11 Tablet",
    category: "Tablets",
    priceMinorUnits: 59900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=450&fit=crop",
    imageAlt: "Canvas 11 tablet with a detachable stylus resting beside it",
    description:
      "An 11-inch tablet with stylus support, a laminated display, and all-day battery for note-taking and media.",
    specifications: [
      { name: "Screen size", value: "11 inches" },
      { name: "Storage", value: "128 GB" },
      { name: "Stylus", value: "Included" },
    ],
  },
  {
    id: "speaker-orbit-mini",
    name: "Orbit Mini Portable Speaker",
    category: "Audio",
    priceMinorUnits: 7900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=450&fit=crop",
    imageAlt: "Orbit Mini cylindrical portable speaker in teal",
    description:
      "A pocket-sized waterproof Bluetooth speaker with rich bass and up to 12 hours of playback.",
    specifications: [
      { name: "Battery life", value: "12 hours" },
      { name: "Water resistance", value: "IP67" },
    ],
  },
  {
    id: "camera-prism-z",
    name: "Prism Z Mirrorless Camera",
    category: "Cameras",
    priceMinorUnits: 189900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=450&fit=crop",
    imageAlt: "Prism Z mirrorless camera with attached lens",
    description:
      "A professional-grade mirrorless camera with 45MP sensor, 4K video recording, and advanced autofocus system.",
    specifications: [
      { name: "Sensor", value: "45 MP Full Frame" },
      { name: "Video", value: "4K 60fps" },
      { name: "ISO Range", value: "100-51200" },
      { name: "Autofocus", value: "693 points" },
    ],
  },
  {
    id: "earbuds-whisper",
    name: "Whisper True Wireless Earbuds",
    category: "Audio",
    priceMinorUnits: 14900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=450&fit=crop",
    imageAlt: "Whisper wireless earbuds in charging case",
    description:
      "Premium true wireless earbuds with active noise cancellation, transparency mode, and 8 hours of playback.",
    specifications: [
      { name: "Battery life", value: "8 hours (32 with case)" },
      { name: "Connectivity", value: "Bluetooth 5.2" },
      { name: "Water resistance", value: "IPX4" },
    ],
  },
  {
    id: "laptop-storm-16",
    name: "Storm 16 Gaming Laptop",
    category: "Laptops",
    priceMinorUnits: 219900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=450&fit=crop",
    imageAlt: "Storm 16 gaming laptop with RGB keyboard illumination",
    description:
      "A powerful 16-inch gaming laptop with high-refresh display, dedicated graphics, and advanced cooling system.",
    specifications: [
      { name: "Screen size", value: "16 inches 165Hz" },
      { name: "Processor", value: "12-core, 4.5 GHz" },
      { name: "Graphics", value: "RTX 4070" },
      { name: "Memory", value: "32 GB" },
      { name: "Storage", value: "1 TB NVMe SSD" },
    ],
  },
  {
    id: "charger-power-hub",
    name: "Power Hub 100W Charger",
    category: "Accessories",
    priceMinorUnits: 6900,
    currencySymbol: "$",
    imageUrl: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&h=450&fit=crop",
    imageAlt: "Power Hub compact multi-port charger in white",
    description:
      "A compact 100W GaN charger with 4 ports for charging laptops, tablets, and phones simultaneously.",
    specifications: [
      { name: "Total power", value: "100W" },
      { name: "Ports", value: "2x USB-C, 2x USB-A" },
      { name: "Technology", value: "GaN" },
    ],
  },
];

/**
 * Validate the mock data at authoring/import time.
 *
 * Requirement 6.4 requires non-empty descriptive alt text on every product
 * image. Rather than defer that guarantee to the presentation layer, we assert
 * it here so a product with missing or whitespace-only `imageAlt` throws as
 * soon as the module is imported.
 */
function assertValidProducts(items: Product[]): void {
  for (const product of items) {
    if (product.imageAlt.trim().length === 0) {
      throw new Error(
        `Invalid mock data: product "${product.id}" has empty imageAlt; ` +
          "every product image must have non-empty descriptive alt text (Requirement 6.4).",
      );
    }
  }
}

assertValidProducts(products);

/** The single source of truth for the storefront's catalog and store info. */
export const mockData: MockData = {
  store,
  products,
};

export default mockData;
