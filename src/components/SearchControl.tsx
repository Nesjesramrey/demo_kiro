import { useId } from 'react';
import styles from './SearchControl.module.css';

/** The maximum number of characters the Search_Control accepts (Requirement 4.5). */
export const SEARCH_MAX_LENGTH = 100;

/**
 * Props for {@link SearchControl}.
 *
 * The component is controlled: the parent (Catalog_View) owns the search text
 * state and updates it in response to `onSearchChange`.
 */
export interface SearchControlProps {
  /** The current search text. */
  value: string;
  /** Emits the current search text upward to the parent. */
  onSearchChange: (text: string) => void;
}

/**
 * Search_Control.
 *
 * A text input that accepts product name text of 0 to 100 characters
 * (Requirement 4.5) and emits the current text upward. It is a controlled
 * component: the parent supplies `value` and receives changes through
 * `onSearchChange`.
 *
 * The 100-character upper bound is enforced with `maxLength`; 0 characters
 * (an empty value) is a valid state, which the Catalog_View treats as "no
 * name-based restriction". Trimming and case-insensitive matching are the
 * domain layer's responsibility, so this control passes the raw text through
 * unchanged.
 *
 * The input is paired with a visible, programmatically-associated `<label>` so
 * the control has an accessible name (Requirement 6, keyboard/AT support).
 */
function SearchControl({ value, onSearchChange }: SearchControlProps) {
  // Stable id linking the label to the input, unique per instance.
  const inputId = useId();

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        Search products
      </label>
      <input
        id={inputId}
        className={styles.input}
        type="search"
        value={value}
        maxLength={SEARCH_MAX_LENGTH}
        placeholder="Search by product name"
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default SearchControl;
