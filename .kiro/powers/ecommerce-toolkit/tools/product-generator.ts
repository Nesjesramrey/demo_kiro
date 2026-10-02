/**
 * Product Generator Tool
 * 
 * Generates product objects with proper structure for the Voltcore catalog.
 */

interface ProductInput {
  name: string;
  category: string;
  priceInDollars: number;
  description: string;
  imageQuery?: string;
  specifications?: Array<{ name: string; value: string }>;
}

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

const CATEGORY_PREFIXES: Record<string, string> = {
  Laptops: 'laptop',
  Smartphones: 'phone',
  Audio: 'audio',
  Wearables: 'watch',
  Monitors: 'monitor',
  Accessories: 'accessory',
  Tablets: 'tablet',
  Cameras: 'camera',
};

const UNSPLASH_QUERIES: Record<string, string> = {
  Laptops: 'photo-1496181133206-80ce9b88a853',
  Smartphones: 'photo-1511707171634-5f897ff02aa9',
  Audio: 'photo-1505740420928-5e560c06d30e',
  Wearables: 'photo-1523275335684-37898b6baf30',
  Monitors: 'photo-1527443224154-c4a3942d3acf',
  Accessories: 'photo-1587829741301-dc798b83add3',
  Tablets: 'photo-1544244015-0df4b3ffc6b0',
  Cameras: 'photo-1516035069371-29a1b244cc32',
};

/**
 * Generate a kebab-case ID from product name
 */
function generateId(name: string, category: string): string {
  const prefix = CATEGORY_PREFIXES[category] || 'product';
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .join('-');
  return `${prefix}-${slug}`;
}

/**
 * Generate alt text from product name
 */
function generateAltText(name: string): string {
  return `${name} product image`;
}

/**
 * Get Unsplash image URL for category
 */
function getImageUrl(category: string, customQuery?: string): string {
  const photoId = customQuery || UNSPLASH_QUERIES[category] || UNSPLASH_QUERIES.Accessories;
  return `https://images.unsplash.com/${photoId}?w=600&h=450&fit=crop`;
}

/**
 * Generate a complete product object
 */
export function generateProduct(input: ProductInput): Product {
  const { name, category, priceInDollars, description, imageQuery, specifications = [] } = input;

  return {
    id: generateId(name, category),
    name,
    category,
    priceMinorUnits: Math.round(priceInDollars * 100),
    currencySymbol: '$',
    imageUrl: getImageUrl(category, imageQuery),
    imageAlt: generateAltText(name),
    description,
    specifications,
  };
}

/**
 * Generate TypeScript code for a product
 */
export function generateProductCode(input: ProductInput): string {
  const product = generateProduct(input);
  
  const specsCode = product.specifications.length > 0
    ? `[\n${product.specifications.map(s => `      { name: "${s.name}", value: "${s.value}" }`).join(',\n')}\n    ]`
    : '[]';

  return `{
    id: "${product.id}",
    name: "${product.name}",
    category: "${product.category}",
    priceMinorUnits: ${product.priceMinorUnits},
    currencySymbol: "${product.currencySymbol}",
    imageUrl: "${product.imageUrl}",
    imageAlt: "${product.imageAlt}",
    description: "${product.description}",
    specifications: ${specsCode},
  }`;
}

// Example usage
const example = generateProduct({
  name: 'Zenith Pro 15',
  category: 'Laptops',
  priceInDollars: 1599.99,
  description: 'A powerful 15-inch laptop for professionals.',
  specifications: [
    { name: 'Screen', value: '15.6 inches' },
    { name: 'Processor', value: '12-core, 3.8 GHz' },
  ],
});

console.log('Generated product:', example);
