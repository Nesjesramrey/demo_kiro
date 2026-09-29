import { useId, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import mockData from '../data/mockData';
import styles from './NavigationBar.module.css';

/**
 * Navigation_Bar.
 *
 * The persistent top navigation for the storefront. Rendered by the App shell
 * outside the router outlet so it stays mounted across every route and is
 * visible at the top of the viewport on initial load (Requirement 1.1).
 *
 * Responsibilities (design's Component Tree):
 * - Render the store name/logo, which links to the Catalog_View (`/`) so
 *   selecting it returns the Visitor to the catalog (Requirement 1.5).
 * - Render exactly one Catalog link (`/`) and exactly one Contact link
 *   (`/contact`), each with a text label (Requirement 1.2).
 * - Highlight the active link based on the current route via `NavLink`, which
 *   applies its `active` state to the matching route (Requirement 1.3).
 * - At viewport <= 768px, present the links through a collapsible menu control
 *   that is collapsed by default and expands when the Visitor activates the
 *   toggle button (Requirement 1.6). The toggle exposes `aria-expanded` and
 *   `aria-controls` so assistive technology can operate it (Requirement 6.8).
 */
function NavigationBar() {
  const { store } = mockData;

  // The collapsible menu is collapsed by default (Requirement 1.6). This state
  // only has a visible effect at <= 768px, where the CSS hides the inline links
  // until `navOpen` is applied; above 768px the links are always shown inline.
  const [isOpen, setIsOpen] = useState(false);

  // Stable id tying the toggle button to the nav region it controls
  // (aria-controls / aria-expanded), unique per instance.
  const navId = useId();

  /**
   * Compose the NavLink className. react-router passes `isActive` for the link
   * matching the current route; we add the scoped `active` class so the
   * selected destination is visually indicated (Requirement 1.3).
   */
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  // Collapse the menu after a link is chosen so the narrow-viewport menu does
  // not stay open covering the new section.
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      {/* Store name/logo returns to the Catalog_View (Req 1.5). */}
      <Link to="/" className={styles.brand} onClick={closeMenu}>
        {store.logoUrl ? (
          <img className={styles.logo} src={store.logoUrl} alt="" aria-hidden="true" />
        ) : null}
        {store.name}
      </Link>

      {/*
       * Collapsible menu toggle (Req 1.6). Hidden above 768px by CSS; at
       * <= 768px it controls whether the links are displayed. aria-expanded
       * reflects the collapsed/expanded state and aria-controls references the
       * nav region (Req 6.8).
       */}
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={isOpen}
        aria-controls={navId}
        aria-label="Toggle navigation menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>

      <nav
        id={navId}
        aria-label="Primary"
        className={isOpen ? `${styles.nav} ${styles.navOpen}` : styles.nav}
      >
        {/* Exactly one Catalog link and one Contact link, each labelled (Req 1.2). */}
        <NavLink to="/" end className={linkClassName} onClick={closeMenu}>
          Catalog
        </NavLink>
        <NavLink to="/contact" className={linkClassName} onClick={closeMenu}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

export default NavigationBar;
