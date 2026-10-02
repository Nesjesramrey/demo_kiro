/**
 * Catalog Validator Tool
 * 
 * Validates the product catalog for data integrity and accessibility compliance.
 */

interface Product {
  id: string;
  name: string;
  category: string;
  priceMinorUnits: number;
  currencySymbol: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  specifications: Array<{ name: string; value: string }>;
}

interface ValidationError {
  productId: string;
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
  stats: {
    totalProducts: number;
    validProducts: number;
    categories: string[];
    priceRange: { min: number; max: number };
  };
}

const VALID_CATEGORIES = [
  'Laptops',
  'Smartphones', 
  'Audio',
  'Wearables',
  'Monitors',
  'Accessories',
  'Tablets',
  'Cameras',
];

/**
 * Validate a single product
 */
function validateProduct(product: Product, allIds: Set<string>): ValidationError[] {
  const errors: ValidationError[] = [];

  // Required fields
  if (!product.id || product.id.trim() === '') {
    errors.push({ productId: product.id || 'unknown', field: 'id', message: 'Product ID is required', severity: 'error' });
  }

  if (!product.name || product.name.trim() === '') {
    errors.push({ productId: product.id, field: 'name', message: 'Product name is required', severity: 'error' });
  }

  // Duplicate ID check
  if (allIds.has(product.id)) {
    errors.push({ productId: product.id, field: 'id', message: 'Duplicate product ID', severity: 'error' });
  }

  // Category validation
  if (!VALID_CATEGORIES.includes(product.category)) {
    errors.push({ productId: product.id, field: 'category', message: `Invalid category: ${product.category}`, severity: 'error' });
  }

  // Price validation
  if (typeof product.priceMinorUnits !== 'number' || product.priceMinorUnits < 0) {
    errors.push({ productId: product.id, field: 'priceMinorUnits', message: 'Price must be a positive number', severity: 'error' });
  }

  if (!Number.isInteger(product.priceMinorUnits)) {
    errors.push({ productId: product.id, field: 'priceMinorUnits', message: 'Price must be an integer (minor units)', severity: 'error' });
  }

  // Accessibility: alt text (WCAG requirement)
  if (!product.imageAlt || product.imageAlt.trim() === '') {
    errors.push({ productId: product.id, field: 'imageAlt', message: 'Image alt text is required for accessibility (WCAG 6.4)', severity: 'error' });
  }

  // Image URL validation
  if (!product.imageUrl || !product.imageUrl.startsWith('http')) {
    errors.push({ productId: product.id, field: 'imageUrl', message: 'Valid image URL is required', severity: 'warning' });
  }

  // Name length warning
  if (product.name && product.name.length > 80) {
    errors.push({ productId: product.id, field: 'name', message: 'Product name exceeds 80 characters (may truncate)', severity: 'warning' });
  }

  return errors;
}

/**
 * Validate the entire catalog
 */
export function validateCatalog(products: Product[]): ValidationResult {
  const allIds = new Set<string>();
  const allErrors: ValidationError[] = [];
  let validCount = 0;

  for (const product of products) {
    const productErrors = validateProduct(product, allIds);
    allErrors.push(...productErrors);
    
    if (productErrors.filter(e => e.severity === 'error').length === 0) {
      validCount++;
    }
    
    allIds.add(product.id);
  }

  const errors = allErrors.filter(e => e.severity === 'error');
  const warnings = allErrors.filter(e => e.severity === 'warning');

  const prices = products.map(p => p.priceMinorUnits).filter(p => p > 0);
  const categories = [...new Set(products.map(p => p.category))];

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats: {
      totalProducts: products.length,
      validProducts: validCount,
      categories,
      priceRange: {
        min: Math.min(...prices) / 100,
        max: Math.max(...prices) / 100,
      },
    },
  };
}

/**
 * Format validation result for display
 */
export function formatValidationResult(result: ValidationResult): string {
  const lines: string[] = [];
  
  lines.push('═══════════════════════════════════════');
  lines.push('       CATALOG VALIDATION REPORT       ');
  lines.push('═══════════════════════════════════════');
  lines.push('');
  lines.push(`Status: ${result.valid ? '✅ VALID' : '❌ INVALID'}`);
  lines.push(`Products: ${result.stats.validProducts}/${result.stats.totalProducts} valid`);
  lines.push(`Categories: ${result.stats.categories.join(', ')}`);
  lines.push(`Price range: $${result.stats.priceRange.min.toFixed(2)} - $${result.stats.priceRange.max.toFixed(2)}`);
  lines.push('');

  if (result.errors.length > 0) {
    lines.push('❌ ERRORS:');
    for (const error of result.errors) {
      lines.push(`  [${error.productId}] ${error.field}: ${error.message}`);
    }
    lines.push('');
  }

  if (result.warnings.length > 0) {
    lines.push('⚠️ WARNINGS:');
    for (const warning of result.warnings) {
      lines.push(`  [${warning.productId}] ${warning.field}: ${warning.message}`);
    }
    lines.push('');
  }

  if (result.valid && result.warnings.length === 0) {
    lines.push('✨ No issues found!');
  }

  return lines.join('\n');
}
