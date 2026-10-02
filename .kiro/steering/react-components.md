# React Component Guidelines

inclusion: manual

## Component Structure
When creating React components for this project:

1. **File Organization**
   - Component: `ComponentName.tsx`
   - Styles: `ComponentName.module.css`
   - Tests: `ComponentName.test.tsx` (same folder or `__tests__/`)

2. **Component Template**
```tsx
import styles from './ComponentName.module.css';

interface ComponentNameProps {
  // Props with JSDoc comments
}

/**
 * Brief description of component purpose.
 * 
 * Requirements addressed: list relevant requirement IDs
 */
function ComponentName({ prop1, prop2 }: ComponentNameProps) {
  return (
    <div className={styles.container}>
      {/* Implementation */}
    </div>
  );
}

export default ComponentName;
```

3. **Accessibility Requirements**
   - All interactive elements must be keyboard accessible
   - Images require descriptive `alt` text (never empty for meaningful images)
   - Form inputs must have associated labels
   - Use semantic HTML (`<button>`, `<nav>`, `<main>`, etc.)
   - Focus states must be visible (handled by global `:focus-visible` in tokens.css)

4. **Styling Rules**
   - Use design tokens from `tokens.css` (e.g., `var(--color-primary)`)
   - Never use hardcoded colors or spacing values
   - Mobile-first responsive design
   - Breakpoints: 768px (tablet), 1024px (desktop)
