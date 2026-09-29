// Pure value-formatting functions for product presentation.
//
// These functions hold behavior that must be correct across a large input
// space (how a name is truncated, how a price is rendered). They take plain
// data and return plain data with no side effects and no dependency on React
// or the DOM, so they are directly unit- and property-testable.

/** Default maximum length for a displayed product name. */
export const DEFAULT_NAME_MAX = 80;

/**
 * Returns a prefix of `name` no longer than `max` characters. When `name` is
 * already within `max`, it is returned unchanged.
 *
 * Requirements: 2.2
 */
export function truncateName(name: string, max: number = DEFAULT_NAME_MAX): string {
  if (name.length <= max) {
    return name;
  }
  return name.slice(0, max);
}

/**
 * Formats an integer amount of minor currency units (e.g. cents) as a display
 * string beginning with `currencySymbol` and carrying exactly two digits after
 * the decimal separator, with grouped thousands (e.g. `$1,299.00`).
 *
 * Storing money as integer minor units avoids binary floating-point rounding
 * artifacts, so the two-decimal formatting is deterministic.
 *
 * Requirements: 2.2
 */
export function formatPrice(
  amountMinorUnits: number,
  currencySymbol: string,
): string {
  const negative = amountMinorUnits < 0;
  const absMinor = Math.abs(Math.trunc(amountMinorUnits));

  const major = Math.trunc(absMinor / 100);
  const minor = absMinor % 100;

  const groupedMajor = major.toLocaleString("en-US");
  const paddedMinor = minor.toString().padStart(2, "0");

  return `${negative ? "-" : ""}${currencySymbol}${groupedMajor}.${paddedMinor}`;
}
