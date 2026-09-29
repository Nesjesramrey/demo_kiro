import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../domain/types';
import { formatPrice, truncateName } from '../domain/format';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

/**
 * Product_Card.
 *
 * Summarizes a single product within the Catalog_View. Renders the product
 * image (with descriptive alt text), the product name truncated to 80
 * characters via `truncateName`, and the price via `formatPrice`
 * (Requirements 2.2, 6.4).
 *
 * Behavior:
 * - Image load failure: the card swaps in a placeholder occupying the same
 *   reserved dimensions as the intended image, so the grid does not reflow.
 *   The `alt` text remains on the element so it is presented in place of the
 *   image (Requirements 2.6, 6.5).
 * - Selecting the card navigates to that product's detail route
 *   `/product/:id`. The whole card is a react-router `Link`, so it is reachable
 *   and operable by keyboard alone (Requirements 3.1, 6.8).
 */
function ProductCard({ product }: ProductCardProps) {
  // Track whether the product image failed to load. On failure we render the
  // placeholder in the same reserved box instead of the broken <img>, keeping
  // the alt text available and the layout stable (Req 2.6, 6.5).
  const [imageFailed, setImageFailed] = useState(false);

  const displayName = truncateName(product.name);
  const displayPrice = formatPrice(product.priceMinorUnits, product.currencySymbol);

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      {/*
       * Fixed-aspect media box. Both the real image and the placeholder fill
       * this box, so the card keeps the same dimensions whether or not the
       * image loads and the grid does not reflow (Req 2.6).
       */}
      <div className={styles.media}>
        {imageFailed ? (
          // Placeholder of the same reserved dimensions. `role="img"` plus
          // `aria-label` keep the descriptive alt text available in place of
          // the image (Req 6.5).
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
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name} title={product.name}>
          {displayName}
        </h3>
        <p className={styles.price}>{displayPrice}</p>
      </div>
    </Link>
  );
}

export default ProductCard;
