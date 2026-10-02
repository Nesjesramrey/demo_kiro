# Testing Guidelines

inclusion: manual

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)
- Test components in isolation
- Focus on user behavior, not implementation details
- Use `screen.getByRole()` for accessibility-friendly queries

### Property-Based Tests (fast-check)
- Use for pure domain functions in `src/domain/`
- Minimum 100 generated cases per property
- Include traceability tags linking to requirements

## Test File Conventions

```typescript
// Feature: feature-name, Property N: description
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';

describe('functionName - Property N: description', () => {
  it('property statement', () => {
    fc.assert(
      fc.property(/* arbitraries */, (input) => {
        // Assertions
      }),
      { numRuns: 100 }
    );
  });
});
```

## Running Tests
```bash
npm run test          # Run once
npm run test:watch    # Watch mode
npx vitest run src/domain/  # Run specific folder
```
