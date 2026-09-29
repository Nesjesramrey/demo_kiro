import type { StoreInfo } from '../domain/types';
import mockData from '../data/mockData';
import ContactForm from './ContactForm';
import styles from './ContactView.module.css';

/**
 * Props for {@link ContactView}.
 *
 * `store` defaults to the Mock_Data store info (the single source of truth), so
 * routes can render the view with no props while tests can inject their own
 * store details for testability.
 */
export interface ContactViewProps {
  store?: StoreInfo;
}

/**
 * Contact view.
 *
 * Renders the Contact_Form alongside the store's contact details (Requirement
 * 5.7). The store exposes at least one of a physical address or an email; both
 * are shown when present. The details sit adjacent to the form in the same
 * layout container so they remain visible without scrolling away from the form.
 */
function ContactView({ store = mockData.store }: ContactViewProps) {
  return (
    <section className={styles.view} aria-labelledby="contact-heading">
      <h1 id="contact-heading" className={styles.title}>
        Get in touch
      </h1>

      <div className={styles.layout}>
        <ContactForm />

        {/*
         * Store contact details, adjacent to and visible with the form
         * (Requirement 5.7). At least one of address / email is present.
         */}
        <aside className={styles.details} aria-label="Store contact details">
          <h2 className={styles.detailsHeading}>{store.name}</h2>

          {store.address && (
            <p className={styles.detailItem}>
              <span className={styles.detailLabel}>Address</span>
              <span className={styles.detailValue}>{store.address}</span>
            </p>
          )}

          {store.contactEmail && (
            <p className={styles.detailItem}>
              <span className={styles.detailLabel}>Email</span>
              <a
                className={styles.detailLink}
                href={`mailto:${store.contactEmail}`}
              >
                {store.contactEmail}
              </a>
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}

export default ContactView;
