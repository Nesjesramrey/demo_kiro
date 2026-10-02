# Add Design Token

Adds a new design token to the project's token system.

## Inputs
- **tokenName**: CSS custom property name (e.g., `--color-brand-secondary`)
- **tokenValue**: The token value
- **category**: One of: color, spacing, typography, radius, shadow, transition

## Steps

1. Open `src/styles/tokens.css`

2. Find the appropriate section based on category:
   - Colors: under `/* ---- Color: ... ---- */`
   - Spacing: under `/* ---- Spacing ---- */`
   - Typography: under `/* ---- Typography ---- */`
   - Radii/shadows: under `/* ---- Radii & elevation ---- */`
   - Transitions: under `/* ---- Transitions ---- */`

3. Add the new token with a comment if needed:
   ```css
   --token-name: value;
   ```

4. If it's a color token, verify WCAG contrast ratios:
   - Text on background: >= 4.5:1
   - Large text: >= 3:1
   - UI components: >= 3:1

## Example
Adding a secondary brand color:
```css
--color-brand-secondary: #fbbc05; /* Google Yellow */
```
