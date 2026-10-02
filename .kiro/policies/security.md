# Security Policy

## Dependencies
- Pin exact versions in package.json (no `^` or `~` for production deps)
- Review new dependencies before adding
- Run `npm audit` periodically
- Prefer well-maintained packages with active communities

## Data Handling
- Never commit secrets, API keys, or credentials
- Use environment variables for sensitive configuration
- Sanitize user input before display (React handles this by default)
- Validate all form inputs client-side AND server-side

## Content Security
- Images from external sources: use trusted CDNs only (Unsplash, etc.)
- No `dangerouslySetInnerHTML` without explicit review
- Escape dynamic content in URLs

## Sensitive Files (do not commit)
- `.env` files
- `*.pem`, `*.key` files
- `credentials.json`
- Any file containing tokens or passwords
