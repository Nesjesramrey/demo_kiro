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
 */
function NavigationBar() {
  const { store } = mockData;

  const [isOpen, setIsOpen] = useState(false);
  const navId = useId();

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      {/* Store logo returns to the Catalog_View (Req 1.5). */}
      <Link to="/" className={styles.brand} onClick={closeMenu}>
        {store.logoUrl ? (
          <img 
            className={styles.logo} 
            src={store.logoUrl} 
            alt={store.name}
          />
        ) : (
          store.name
        )}
      </Link>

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
