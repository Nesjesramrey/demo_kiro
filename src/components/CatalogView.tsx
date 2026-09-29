import { useState } from 'react';
import type { Product } from '../domain/types';
import { ALL_CATEGORY, filterProducts } from '../domain/filtering';
import { selectPage } from '../domain/catalog';
import mockData from '../data/mockData';
import CategoryFilter from './CategoryFilter';
import SearchControl from './SearchControl';
import ProductGrid from './ProductGrid';
import styles from './CatalogView.module.css';

/**
 * Props for {@link CatalogView}.
 *
 * `products` is injectable so the view is testable in isolation; task 12.1 will
 * wire the route to pass `mockData.products` explicitly. The default keeps the
 * component renderable on its own from the single source of truth.
 */
export interface CatalogViewProps {
  /** The catalog products. Defaults to the Mock_Data products. */
  products?: Product[];
}

/**
 * Catalog_View.
 *
 * Owns the transient UI state `selectedCategory` (defaulting to "All",
 * Requirement 4.2) and `searchText`, then derives the visible product list on
 * every render by calling `filterProducts(products, selectedCategory,
 * searchText)` (Requirements 4.3, 4.4, 4.6, 4.7) and capping it to a single
 * page via `selectPage` (Requirement 2.1). Derived state is never stored, so
 * filtering and search cannot drift out of sync.
 *
 * The view renders the Category_Filter, Search_Control, and product grid. It
 * distinguishes two empty states, keeping the filter and search controls
 * available in both cases so the Visitor can always adjust criteria:
 *
 *   - The Mock_Data contains zero products: an empty-catalog message
 *     (Requirement 2.5).
 *   - The Mock_Data has products but the current filter/search matches none:
 *     a distinct no-match message (Requirement 4.8).
 */
function CatalogView({ products = mockData.products }: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);
  const [searchText, setSearchText] = useState<string>('');

  // Derived, not stored: recomputed on every render from the inputs.
  const filtered = filterProducts(products, selectedCategory, searchText);
  const visible = selectPage(filtered);

  // Distinguish the two empty conditions. A zero-product catalog is a data
  // state (Req 2.5); a non-empty catalog with no matches is a criteria state
  // (Req 4.8).
  const catalogIsEmpty = products.length === 0;
  const noMatches = !catalogIsEmpty && visible.length === 0;

  return (
    <section className={styles.catalog} aria-label="Product catalog">
      <div className={styles.controls}>
        <CategoryFilter
          products={products}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <SearchControl value={searchText} onSearchChange={setSearchText} />
      </div>

      {catalogIsEmpty ? (
        <p className={styles.emptyState} role="status">
          No products are available right now. Please check back later.
        </p>
      ) : noMatches ? (
        <p className={styles.emptyState} role="status">
          No products match your criteria. Try a different category or search
          term.
        </p>
      ) : (
        <ProductGrid products={visible} />
      )}
    </section>
  );
}

export default CatalogView;
