# Project Overview - Voltcore Electronics Storefront

## Description
Voltcore Electronics is a modern e-commerce storefront for consumer electronics built with React, TypeScript, and Vite. The project follows a spec-driven development approach with a focus on accessibility (WCAG 2.1 AA) and clean architecture.

## Tech Stack
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Routing**: React Router DOM 6
- **Styling**: CSS Modules with design tokens
- **Testing**: Vitest + React Testing Library + fast-check (property-based testing)

## Project Structure
```
src/
├── components/     # React components with co-located CSS modules
├── data/          # Mock data (single source of truth)
├── domain/        # Pure business logic (filtering, validation, formatting)
├── styles/        # Global styles and design tokens
└── test/          # Test setup and utilities
```

## Key Patterns
1. **Design Tokens**: All colors, spacing, typography defined in `tokens.css`
2. **CSS Modules**: Component-scoped styles with `.module.css` suffix
3. **Domain Separation**: Pure functions in `/domain` for testability
4. **Property-Based Testing**: Use fast-check for domain logic validation

## Commands
- `npm run dev` - Start development server
- `npm run build` - TypeScript check + production build
- `npm run test` - Run all tests
- `npm run test:watch` - Watch mode for tests
