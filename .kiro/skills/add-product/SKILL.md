# Add Product to Catalog

Adds a new product to the mock data catalog with all required fields.

## Inputs
- **name**: Product display name
- **category**: One of: Laptops, Smartphones, Audio, Wearables, Monitors, Accessories, Tablets, Cameras
- **price**: Price in dollars (will be converted to minor units)
- **imageUrl**: URL to product image (preferably Unsplash)
- **imageAlt**: Descriptive alt text for accessibility
- **description**: Product description paragraph
- **specifications**: Array of {name, value} pairs (can be empty)

## Steps

1. Open `src/data/mockData.ts`

2. Generate a kebab-case ID from the product name

3. Add new product object to the `products` array:
   ```typescript
   {
     id: "generated-id",
     name: "Product Name",
     category: "Category",
     priceMinorUnits: priceInCents,
     currencySymbol: "$",
     imageUrl: "https://...",
     imageAlt: "Descriptive alt text",
     description: "Product description",
     specifications: [
       { name: "Spec", value: "Value" }
     ],
   }
   ```

4. Verify the build passes: `npm run build`

## Validation
- imageAlt must not be empty (Requirement 6.4)
- priceMinorUnits must be a positive integer
- category must be an existing category or new one added to domain/categories.ts
