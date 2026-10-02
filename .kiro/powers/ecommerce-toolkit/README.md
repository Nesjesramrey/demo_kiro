# E-commerce Toolkit Power

A comprehensive toolkit for developing and maintaining the Voltcore Electronics storefront.

## Features

### 🛍️ Product Generator
Generate new products with all required fields, automatic ID generation, and Unsplash image suggestions.

### ✅ Catalog Validator
Validate catalog data for:
- Missing required fields
- Invalid price formats
- Empty alt text (accessibility)
- Duplicate product IDs
- Category consistency

### 💰 Price Calculator
Calculate and format prices with:
- Minor units conversion (cents)
- Discount calculations
- Tax calculations
- Currency formatting

### 📦 Bulk Import
Import products from external sources (JSON/CSV) with validation.

## Usage

### Generate a Product
```
Use the generate-product skill to create a new laptop product called "Zenith Pro 15"
```

### Validate Catalog
```
Run catalog validation to check for issues in mockData.ts
```

### Calculate Price
```
Calculate the final price of $1299.99 with 15% discount and 8% tax
```

## Steering Files

- **catalog-management.md**: Guidelines for managing the product catalog
- **pricing-guidelines.md**: Rules for pricing, discounts, and currency handling
