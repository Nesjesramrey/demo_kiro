# Code Quality Policy

## TypeScript
- Strict mode enabled (`strict: true` in tsconfig)
- No `any` types - use proper typing or `unknown`
- Prefer interfaces over type aliases for object shapes
- Export types separately from implementations

## React
- Functional components only (no class components)
- Use hooks for state and effects
- Prefer controlled components for forms
- Memoize expensive computations with `useMemo`/`useCallback` when needed

## CSS
- No inline styles except for truly dynamic values
- Use CSS Modules for component styles
- All values must reference design tokens
- Mobile-first media queries

## Accessibility (WCAG 2.1 AA)
- Minimum contrast ratio 4.5:1 for text
- All interactive elements keyboard accessible
- Proper heading hierarchy (h1 → h2 → h3)
- Form inputs must have visible labels
- Images must have meaningful alt text

## Git
- Commit messages: imperative mood, max 72 chars first line
- Feature branches: `feature/description`
- Bugfix branches: `fix/description`
- No force pushes to main
