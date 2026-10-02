# Pricing Guidelines

inclusion: auto
name: pricing-guidelines
description: Rules for pricing, discounts, currency handling and price display

## Price Storage

### Minor Units (Cents)
All prices are stored as integers in minor units to avoid floating-point errors:

```typescript
// ✅ Correct
priceMinorUnits: 129900  // $1,299.00

// ❌ Wrong
price: 1299.99  // Floating point issues
```

### Conversion Functions

```typescript
// Dollars to cents
const toCents = (dollars: number): number => Math.round(dollars * 100);

// Cents to display string
const formatPrice = (cents: number, symbol = '$'): string => {
  return `${symbol}${(cents / 100).toFixed(2)}`;
};
```

## Price Display Rules

1. **Always show 2 decimal places**: $1,299.00 not $1299
2. **Use thousands separator**: $1,299.00 not $1299.00
3. **Currency symbol before number**: $99.99 not 99.99$
4. **No space between symbol and number**: $99.99 not $ 99.99

## Discount Calculations

```typescript
const applyDiscount = (priceMinorUnits: number, discountPercent: number): number => {
  const discount = Math.round(priceMinorUnits * (discountPercent / 100));
  return priceMinorUnits - discount;
};

// Example: 15% off $1,299.00
applyDiscount(129900, 15);  // 110415 ($1,104.15)
```

## Tax Calculations

```typescript
const addTax = (priceMinorUnits: number, taxPercent: number): number => {
  const tax = Math.round(priceMinorUnits * (taxPercent / 100));
  return priceMinorUnits + tax;
};

// Example: 8% tax on $1,104.15
addTax(110415, 8);  // 119248 ($1,192.48)
```

## Price Ranges

| Category | Min | Max | Typical |
|----------|-----|-----|---------|
| Accessories | $29 | $199 | $79 |
| Audio | $49 | $499 | $149 |
| Wearables | $99 | $599 | $249 |
| Smartphones | $299 | $1,499 | $899 |
| Tablets | $299 | $1,299 | $599 |
| Laptops | $499 | $2,999 | $1,299 |
| Monitors | $199 | $1,499 | $449 |
| Cameras | $499 | $3,999 | $1,299 |
