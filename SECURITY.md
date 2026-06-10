# Security Model

Carbon Compass treats security and privacy as a foundational feature.

## Threat Model & Browser Security

- **No Backend / No APIs**: Carbon Compass does not transmit data. All data remains within the client browser.
- **Hostile Local Storage**: We treat `localStorage` as potentially hostile or corrupted.
  - Every read from storage is validated through strict Zod schemas.
  - If data is tampered with, malformed, or has the wrong shape, the app safely fails closed (returns `null`), treating it as an empty state.
  - Quota errors and disabled storage (e.g., private browsing) are caught safely.
- **Content Security Policy (CSP)**:
  - A strict nonce is generated in Next.js middleware for every request.
  - Script execution is tightly controlled using `strict-dynamic`.
  - Framing is blocked (`X-Frame-Options: DENY`).
  - Device APIs (Camera, Microphone, Geolocation) are blocked by Permissions-Policy.

## Reporting Vulnerabilities

If you discover any security vulnerabilities, please do not report them via public issues. Although this app handles no sensitive server data, we take client-side vulnerabilities (e.g., XSS) seriously. Please reach out to the repository maintainers privately.
