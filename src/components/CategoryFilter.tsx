import { useId } from 'react';
import type { Product } from '../domain/types';
import { ALL_CATEGORY, categoryFilterOptions } from '../domain/categories';
import styles from './CategoryFilter.module.css';

/**
 * Props for {@link CategoryFilter}.
 *
 * The component is controlled: the parent (Catalog_View) owns the
 * `selectedCategory` state and updates it in response to `onCategoryChange`.
 */
export interface CategoryFilterProps {
  /**
   * The catalog products. The option list is derived from these via
   * `categoryFilterOptions` so the filter can never offer a category that no
   * product belongs to, and cannot omit one that exists (Requirement 4.1).
   */
  products: Product[];
  /** The currently selected category. `"All"` means no category restriction. */
  selectedCategory: string;
  /** Emits the newly selected category upward to the parent. */
  onCategoryChange: (category: string) => void;
}

/**
 * Category_Filter.
 *
 * Renders an "All" option plus one option per distinct category present in the
 * Mock_Data (Requirement 4.1) and emits the selection upward. It is a
 * controlled component: the parent supplies `selectedCategory` and receives
 * changes through `onCategoryChange`.
 *
 * The default of "All" (Requirement 4.2) is owned by the parent's initial
 * `selectedCategory` state; this control simply reflects and reports the value.
 *
 * The select is paired with a visible, programmatically-associated `<label>`
 * so the control has an accessible name (Requirement 6, keyboard/AT support).
 */
function CategoryFilter({
  products,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const options = categoryFilterOptions(products);

  // Stable id linking the label to the select, unique per instance.
  const selectId = useId();

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={selectId}>
        Category
      </label>
      <select
        id={selectId}
        className={styles.select}
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        {options.map((category) => (
          <option key={category} value={category}>
            {category === ALL_CATEGORY ? 'All' : category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
