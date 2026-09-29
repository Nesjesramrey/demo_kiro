import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product } from '../domain/types';
import { findProductById } from '../domain/catalog';
import { formatPrice } from '../domain/format';
import mockData from '../data/mockData';
import styles from './ProductDetailView.module.css';

interface ProductDetailViewProps {
  /**
   * The product collection to look up against. Defaults to the Mock_Data
   * products (the single source of truth) but is injectable so the view is
   * testable without the global mock catalog.
   */
  products?: Product[];
}

/**
 * Product_Detail_View.
 *
 * Reads the `:id` route param and resolves the selected product via
 * `findProductById`.
 *
 * On a match (Requirements 3.3, 3.4, 3.5, 3.6, 3.7, 3.8):
 * - Renders the product image (with an `onError` placeholder of the same
 *   reserved dimensions, preserving the descriptive alt text), name, price
 *   (via `formatPrice`), and description.
 * - Renders every specification entry as a name/value pair, or a
 *   "no specifications available" message when there are none.
 * - Provides a back-to-catalog control (link to `/`).
 * - Renders a presentational "Add to Cart" control styled with the contrasting
 *   accent fill token so it is visually distinguished from every other control.
 *
 * On no match (Requirement 3.2):
 * - Renders a "product unavailable" message with a control back to the catalog.
 */
function ProductDetailView({
  products = mockData.products,
}: ProductDetailViewProps) {
  const { id } = useParams<{ id: string }>();

  // Track whether the product image failed to load. On failure we render the
  // placeholder in the same reserved box instead of the broken <img>, keeping
  // the alt text available and the layout stable (Req 3.4).
  const [imageFailed, setImageFailed] = useState(false);

  const lookup = findProductById(products, id ?? '');

  // No matching entry in the Mock_Data (Req 3.2).
  if (!lookup.found) {
    return (
      <section className={styles.unavailable} role="alert">
        <h1 className={styles.unavailableHeading}>Product unavailable</h1>
        <p className={styles.unavailableText}>
          We couldn't find the product you're looking for. It may have been
          removed or the link may be incorrect.
        </p>
        <Link to="/" className={styles.back}>
          Back to catalog
        </Link>
      </section>
    );
  }

  const { product } = lookup;
  const displayPrice = formatPrice(
    product.priceMinorUnits,
    product.currencySymbol,
  );
  const hasSpecifications = product.specifications.length > 0;

  return (
    <section className={styles.detail}>
      {/* Back-to-catalog control (Req 3.7). */}
      <Link to="/" className={styles.back}>
        Back to catalog
      </Link>

      <div className={styles.layout}>
        {/*
         * Fixed-aspect media box. Both the real image and the placeholder fill
         * this box, so the layout keeps the same dimensions whether or not the
         * image loads (Req 3.4).
         */}
        <div className={styles.media}>
          {imageFailed ? (
            // Placeholder of the same reserved dimensions. `role="img"` plus
            // `aria-label` keep the descriptive alt text available in place of
            // the image (Req 3.4, 6.5).
            <div
              className={styles.placeholder}
              role="img"
              aria-label={product.imageAlt}
            >
              <span className={styles.placeholderText}>{product.imageAlt}</span>
            </div>
          ) : (
            <img
              className={styles.image}
              src={product.imageUrl}
              alt={product.imageAlt}
              onError={() => setImageFailed(true)}
            />
          )}
        </div>

        <div className={styles.info}>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>{displayPrice}</p>
          <p className={styles.description}>{product.description}</p>

          {/* Specifications: name/value pairs (Req 3.5) or empty message (Req 3.6). */}
          <div>
            <h2 className={styles.specsHeading}>Specifications</h2>
            {hasSpecifications ? (
              <dl className={styles.specs}>
                {product.specifications.map((spec, index) => (
                  <div
                    key={`${spec.name}-${index}`}
                    style={{ display: 'contents' }}
                  >
                    <dt className={styles.specName}>{spec.name}</dt>
                    <dd className={styles.specValue}>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className={styles.noSpecs}>No specifications available.</p>
            )}
          </div>

          {/*
           * "Add to Cart" control (Req 3.8). Styled with the contrasting accent
           * fill token so it is visually distinguished from every other control
           * in the view. Presentational only — no cart behavior is in scope.
           */}
          <button type="button" className={styles.addToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailView;
