# Security model and reporting

## Current application scope

Gujarat Travel Assistant is currently a public, browser-side travel-planning website. It has **no user accounts, login, backend database, authenticated API, middleware authentication, or server-issued user tokens**. The repository tree contains no API route handlers or middleware. Do not describe the current application as having authentication or account security.

The trip planner stores itinerary selections, travel date, traveller count, and origin in the visitor's own browser using `localStorage` (see `src/lib/trip.js`). This data:
- is controlled by the visitor and can be edited or deleted with browser tools;
- is not an identity credential and must never be used to authorize access;
- is not encrypted by the application and must not contain passwords, API keys, payment details, or other secrets;
- is not synced to a server or another device.

The trip storage code independently handles malformed JSON for its separate keys, filters saved destination slugs against known destination records, limits city keys to the known city list, and catches storage failures. City stop IDs are also pruned against a city's current stop data when the My Trip page loads. This is useful data-integrity handling, not an authentication control.

The Contact page uses a browser `mailto:` link; it does not post a message to an application server. The AI Assistant is a disabled placeholder and does not submit prompts to an AI service.

Treat all browser storage, URL parameters, form values, and client-side state as untrusted input. Validate values again at any future server/API boundary. React's normal text rendering should be preferred; avoid inserting untrusted strings as raw HTML.

## Environment variables and credentials

- Only put values that are intentionally public in variables prefixed with `NEXT_PUBLIC_`. These values can be exposed to browser code.
- Never put provider API keys, database credentials, signing secrets, service-role keys, or other private credentials in `NEXT_PUBLIC_*`, committed files, or browser storage.
- Keep real local environment files out of Git; `.gitignore` excludes `.env*` while allowing the safe `.env.example` template.
- The checked-in `.env.example` contains only the public site origin and optional contact email; these are not authentication secrets.
- If a backend or AI provider is added, keep credentials in server-only environment variables and call the provider from a server-side route or service.

## HTTP security headers

`next.config.mjs` currently configures:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` disabling camera, microphone, and geolocation.

The repository configures `Content-Security-Policy-Report-Only` in `next.config.mjs`. This is a reporting-only policy: it does not block resources and is not an enforced CSP. Review real-browser violation reports against the site's Next.js scripts, Google Fonts, images, maps, and weather integrations before changing it to an enforcing `Content-Security-Policy`. Strict-Transport-Security (HSTS) is not configured in `next.config.mjs`; the production baseline check observed HSTS on the tested Vercel responses, so HSTS is currently supplied by the hosting layer. Recheck it if the deployment host or domain setup changes.

## Requirements before adding login, admin, or private APIs

A future implementation must not rely on hiding buttons or checking roles only in React. Enforce authentication and authorization on the server for every protected operation. Prefer a maintained authentication provider/library rather than inventing a token system.

At minimum:
- use HTTPS and secure, HttpOnly, SameSite cookies for browser sessions where applicable;
- use a maintained password-hashing algorithm if passwords are managed directly; never store plaintext passwords;
- validate session expiry, logout/revocation, and authorization on the server;
- protect state-changing cookie-authenticated requests against CSRF;
- validate and bound request bodies, and rate-limit login, contact, and AI endpoints;
- avoid logging credentials, session cookies, access tokens, or personal data;
- keep administrative routes and data inaccessible without a server-verified admin role.

## Automated checks and known limitations

The repository now has the following automated checks:

- **Pull request / main CI:** installs locked dependencies with `npm ci`, runs `npm audit --audit-level=high`, and runs the Next.js production build.
- **Dependabot:** checks npm dependencies and GitHub Actions dependencies weekly and can open update pull requests.
- **CodeQL:** analyzes JavaScript and TypeScript on pushes and pull requests to `main`, weekly, and on manual dispatch.

The main-branch CI run and CodeQL analysis for the security-hardening commit completed successfully on 2026-12-31. This confirms those specific automated jobs passed; it does not prove that the application is free of vulnerabilities.

Known limitations:

- GitHub secret-scanning and push-protection settings have not been independently verified. Do not assume they are enabled.
- A formal penetration test has not been performed.
- A complete manual vulnerability review of every source file and every deployed response has not been performed.
- CSP is configured only in report-only mode; it is not enforced. Browser-based violation review is still required before enabling an enforcing policy.
- HSTS was observed on selected production responses and appears to be supplied by Vercel; it is not configured in `next.config.mjs`.
- Production HTTP security headers were spot-checked on selected live routes; this is not a comprehensive test of every route or response.

This document records the current design, implemented automation, and checks actually performed. It is not a security certification or a claim that a formal penetration test has been performed.

## Reporting a vulnerability

Please report suspected vulnerabilities privately through the repository's GitHub Security tab / private vulnerability reporting, if enabled. Do not publish secrets, personal data, or exploit details in a public issue. If private reporting is unavailable, contact the repository maintainer privately through an established channel.
