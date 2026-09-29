import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import fc from 'fast-check';
import App from './App';

describe('scaffolding smoke test', () => {
  it('renders the App shell into the DOM (jsdom + testing-library)', () => {
    // App uses router primitives, so it must be rendered within a Router.
    // (Full navigation behavior is covered by task 7.3's tests.)
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    // The real Catalog_View renders a section labelled "Product catalog"
    // at the "/" route. Assert on that landmark's accessible name — a stable
    // signal that the real view (not a placeholder) mounted end to end.
    expect(
      screen.getByRole('region', { name: /product catalog/i }),
    ).toBeInTheDocument();
  });

  it('runs fast-check property tests (domain test tooling)', () => {
    fc.assert(
      fc.property(fc.integer(), fc.integer(), (a, b) => {
        expect(a + b).toBe(b + a);
      }),
    );
  });
});
