/**
 * Price Calculator Tool
 * 
 * Utilities for price calculations, formatting, and conversions.
 */

interface PriceBreakdown {
  originalPriceCents: number;
  discountPercent: number;
  discountAmountCents: number;
  subtotalCents: number;
  taxPercent: number;
  taxAmountCents: number;
  finalPriceCents: number;
  formatted: {
    original: string;
    discount: string;
    subtotal: string;
    tax: string;
    final: string;
  };
}

/**
 * Convert dollars to cents (minor units)
 */
export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}

/**
 * Convert cents to dollars
 */
export function toDollars(cents: number): number {
  return cents / 100;
}

/**
 * Format cents as currency string
 */
export function formatPrice(cents: number, symbol = '$'): string {
  const dollars = toDollars(cents);
  return `${symbol}${dollars.toLocaleString('en-US', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`;
}

/**
 * Apply a percentage discount
 */
export function applyDiscount(priceCents: number, discountPercent: number): number {
  const discount = Math.round(priceCents * (discountPercent / 100));
  return priceCents - discount;
}

/**
 * Calculate tax amount
 */
export function calculateTax(priceCents: number, taxPercent: number): number {
  return Math.round(priceCents * (taxPercent / 100));
}

/**
 * Add tax to price
 */
export function addTax(priceCents: number, taxPercent: number): number {
  return priceCents + calculateTax(priceCents, taxPercent);
}

/**
 * Calculate full price breakdown with discount and tax
 */
export function calculatePriceBreakdown(
  originalPriceCents: number,
  discountPercent = 0,
  taxPercent = 0,
  symbol = '$'
): PriceBreakdown {
  const discountAmountCents = Math.round(originalPriceCents * (discountPercent / 100));
  const subtotalCents = originalPriceCents - discountAmountCents;
  const taxAmountCents = Math.round(subtotalCents * (taxPercent / 100));
  const finalPriceCents = subtotalCents + taxAmountCents;

  return {
    originalPriceCents,
    discountPercent,
    discountAmountCents,
    subtotalCents,
    taxPercent,
    taxAmountCents,
    finalPriceCents,
    formatted: {
      original: formatPrice(originalPriceCents, symbol),
      discount: discountPercent > 0 ? `-${formatPrice(discountAmountCents, symbol)}` : '$0.00',
      subtotal: formatPrice(subtotalCents, symbol),
      tax: taxPercent > 0 ? `+${formatPrice(taxAmountCents, symbol)}` : '$0.00',
      final: formatPrice(finalPriceCents, symbol),
    },
  };
}

/**
 * Format price breakdown for display
 */
export function formatPriceBreakdown(breakdown: PriceBreakdown): string {
  const lines: string[] = [];
  
  lines.push('┌─────────────────────────────────┐');
  lines.push('│       PRICE CALCULATION         │');
  lines.push('├─────────────────────────────────┤');
  lines.push(`│ Original:      ${breakdown.formatted.original.padStart(15)} │`);
  
  if (breakdown.discountPercent > 0) {
    lines.push(`│ Discount (${breakdown.discountPercent}%): ${breakdown.formatted.discount.padStart(15)} │`);
    lines.push(`│ Subtotal:      ${breakdown.formatted.subtotal.padStart(15)} │`);
  }
  
  if (breakdown.taxPercent > 0) {
    lines.push(`│ Tax (${breakdown.taxPercent}%):      ${breakdown.formatted.tax.padStart(15)} │`);
  }
  
  lines.push('├─────────────────────────────────┤');
  lines.push(`│ TOTAL:         ${breakdown.formatted.final.padStart(15)} │`);
  lines.push('└─────────────────────────────────┘');
  
  return lines.join('\n');
}

// Example usage
const example = calculatePriceBreakdown(
  toCents(1299.99),  // $1,299.99
  15,                 // 15% discount
  8                   // 8% tax
);

console.log(formatPriceBreakdown(example));
/*
Output:
┌─────────────────────────────────┐
│       PRICE CALCULATION         │
├─────────────────────────────────┤
│ Original:            $1,299.99 │
│ Discount (15%):       -$195.00 │
│ Subtotal:            $1,104.99 │
│ Tax (8%):              +$88.40 │
├─────────────────────────────────┤
│ TOTAL:               $1,193.39 │
└─────────────────────────────────┘
*/
