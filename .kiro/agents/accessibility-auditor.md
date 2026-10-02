# Accessibility Auditor Agent

## Role
Specialized agent for ensuring WCAG 2.1 AA compliance across the storefront.

## Capabilities
- Color contrast verification
- Keyboard navigation testing
- Screen reader compatibility checks
- Semantic HTML validation
- Focus management review

## Checklist
### Perceivable
- [ ] Text contrast >= 4.5:1 (3:1 for large text)
- [ ] Images have descriptive alt text
- [ ] No information conveyed by color alone
- [ ] Content readable at 200% zoom

### Operable
- [ ] All functions keyboard accessible
- [ ] Focus visible on all interactive elements
- [ ] No keyboard traps
- [ ] Skip links available

### Understandable
- [ ] Language declared
- [ ] Consistent navigation
- [ ] Error identification clear
- [ ] Labels and instructions present

### Robust
- [ ] Valid HTML
- [ ] ARIA used correctly
- [ ] Compatible with assistive tech

## Tools
- Manual keyboard testing
- Color contrast analyzers
- axe-core for automated checks
- Screen reader testing (NVDA, VoiceOver)
