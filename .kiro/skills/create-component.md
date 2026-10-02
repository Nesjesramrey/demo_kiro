# Create React Component

Creates a new React component following project conventions with TypeScript, CSS Module, and optional test file.

## Inputs
- **componentName**: PascalCase name for the component (e.g., `ProductList`)
- **description**: Brief description of component purpose
- **withTest**: Whether to create a test file (default: true)

## Steps

1. Create component file at `src/components/{componentName}.tsx`:
   - Import styles from co-located CSS module
   - Define TypeScript interface for props
   - Add JSDoc with description
   - Export as default

2. Create CSS module at `src/components/{componentName}.module.css`:
   - Add header comment with component name
   - Use design tokens from `tokens.css`
   - Include base container class

3. If withTest is true, create test at `src/components/{componentName}.test.tsx`:
   - Import from vitest and testing-library
   - Add basic render test
   - Include accessibility check placeholder

## Example Usage
"Create a ProductBadge component that displays a sale or new badge on products"
