# Catalog Management

inclusion: auto
name: catalog-management
description: Guidelines for managing the product catalog, adding products, and maintaining data quality

## Product Data Structure

Every product must include:

```typescript
interface Product {
  id: string;           // Kebab-case, unique (e.g., "laptop-aurora-14")
  name: string;         // Display name, max 100 chars recommended
  category: string;     // Must match existing category
  priceMinorUnits: number;  // Price in cents (integer)
  currencySymbol: string;   // "$", "€", etc.
  imageUrl: string;     // HTTPS URL to product image
  imageAlt: string;     // Non-empty descriptive text (accessibility)
  description: string;  // Product description paragraph
  specifications: Array<{name: string, value: string}>;
}
```

## Categories

Valid categories for Voltcore:
- Laptops
- Smartphones
- Audio
- Wearables
- Monitors
- Accessories
- Tablets
- Cameras

## Image Guidelines

1. **Source**: Use Unsplash for free, high-quality images
2. **Format**: `https://images.unsplash.com/photo-{id}?w=600&h=450&fit=crop`
3. **Aspect Ratio**: 4:3 for cards, 1:1 for detail view
4. **Alt Text**: Describe the product, not the image style
   - ✅ "Aurora 14 Ultrabook shown open at a three-quarter angle"
   - ❌ "Product photo" or empty

## ID Generation Rules

1. Start with product type: `laptop-`, `phone-`, `headphones-`
2. Add model name in kebab-case
3. Examples:
   - "Aurora 14 Ultrabook" → `laptop-aurora-14`
   - "Nimbus X 5G Smartphone" → `phone-nimbus-x`

## Adding New Products

1. Open `src/data/mockData.ts`
2. Add product to the `products` array
3. Verify with `npm run build`
4. Check the catalog view at http://localhost:5173/
