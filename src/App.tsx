import { Route, Routes } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import CatalogView from './components/CatalogView';
import ProductDetailView from './components/ProductDetailView';
import ContactView from './components/ContactView';
import mockData from './data/mockData';
// Import design tokens once at the shell so the CSS custom properties defined
// on :root apply globally to every descendant view (colors, spacing,
// typography, focus indicators). Requirement 6.6 / 6.7 contrast guarantees
// live in these tokens.
import './styles/tokens.css';

/**
 * App shell.
 *
 * Renders the persistent Navigation_Bar OUTSIDE the router outlet so it stays
 * mounted across every route and is visible at the top of the viewport on
 * initial load (Requirement 1.1). Only the routed section below it swaps as the
 * Visitor navigates.
 *
 * Routes (per design's Routing and Navigation table):
 *   /             -> Catalog_View
 *   /product/:id  -> Product_Detail_View
 *   /contact      -> Contact view
 *   *             -> "section unavailable" fallback (Requirement 1.4)
 *
 * Every routed view is sourced from the Mock_Data module — the single source of
 * truth — wired explicitly here so the data flow is visible at the shell
 * (Requirements 1.1, 2.1, 3.1, 4.2, 5.7):
 *   - CatalogView receives `mockData.products`.
 *   - ProductDetailView receives `mockData.products` and reads `:id` internally.
 *   - ContactView receives `mockData.store`.
 */
function App() {
  return (
    <>
      {/* Persistent across every route — rendered outside <Routes> (Req 1.1). */}
      <NavigationBar />

      <main>
        <Routes>
          {/* Catalog_View (Req 2.1, 4.2), fed from the single Mock_Data source. */}
          <Route path="/" element={<CatalogView products={mockData.products} />} />
          {/* Product_Detail_View (Req 3.1); reads `:id` and looks up in Mock_Data. */}
          <Route
            path="/product/:id"
            element={<ProductDetailView products={mockData.products} />}
          />
          {/* Contact view (Req 5.7), fed the store details from Mock_Data. */}
          <Route path="/contact" element={<ContactView store={mockData.store} />} />
          {/*
           * Fallback for any unresolved route. The shell (Navigation_Bar) is
           * retained above and only this section reports that it is unavailable
           * (Requirement 1.4) rather than showing a blank screen.
           */}
          <Route path="*" element={<SectionUnavailable />} />
        </Routes>
      </main>
    </>
  );
}

/**
 * Rendered for any route that does not resolve to a valid section. The
 * Navigation_Bar remains mounted above this, so the current shell is retained
 * and the Visitor sees an explicit unavailable message (Requirement 1.4).
 */
function SectionUnavailable() {
  return (
    <section style={{ padding: 'var(--space-5)' }} role="alert">
      <h1>Section unavailable</h1>
      <p>
        This section is unavailable. Use the navigation above to return to the
        catalog or contact page.
      </p>
    </section>
  );
}

export default App;
