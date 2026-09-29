import type { Product } from '../domain/types';
import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

/**
 * Product grid.
 *
 * Arranges one Product_Card per product in a responsive CSS-grid layout. The
 * column count is governed by the shared breakpoint tokens (768px, 1024px) so
 * the catalog agrees with the rest of the storefront on responsive thresholds:
 *
 *   - viewport <= 768px          -> 1 column          (Requirements 2.4, 6.1)
 *   - 768px < viewport <= 1024px -> 2 columns (>= 2)   (Requirements 2.4, 6.2)
 *   - viewport > 1024px          -> 3-5 columns        (Requirements 2.3, 6.3)
 *
 * The column rules live entirely in the scoped CSS module via media queries;
 * this component is a thin presentational wrapper that maps products to cards.
 * Empty-state handling (zero products / no matches) is owned by the CatalogView
 * (Requirements 2.5, 4.8), so the grid simply renders whatever list it is given.
 */
interface ProductGridProps {
  /** Products to render, one Product_Card each, in the given order. */
  products: Product[];
}

function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className={styles.grid} aria-label="Product catalog">
      {products.map((product) => (
        <li key={product.id} className={styles.cell}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

export default ProductGrid;
