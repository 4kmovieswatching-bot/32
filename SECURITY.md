# Security model and reporting

## Current application scope

Gujarat Travel Assistant is currently a public, browser-side travel-planning website. It has **no user accounts, login, backend database, authenticated API, or server-issued user tokens**. Do not describe the current application as having authentication or account security.

The trip planner stores itinerary selections, travel date, traveller count, and origin in the visitor's own browser using `localStorage` (see `src/lib/trip.js`). This data:
- is controlled by the visitor and can be edited or deleted with browser tools;
- is not an identity credential and must never be used to authorize access;
- is not encrypted by the application and must not contain passwords, API keys, payment details, or other secrets;
- is not synced to a server or another device.

Treat all browser storage, URL parameters, form values, and client-side state as untrusted input. Validate values again at any future server/API boundary. React's normal text rendering should be preferred; avoid inserting untrusted strings as raw HTML.

## Environment variables and credentials

- Only put values that are intentionally public in variables prefixed with `NEXT_PUBLIC_`. These values can be exposed to browser code.
- Never put provider API keys, database credentials, signing secrets, service-role keys, or other private credentials in `NEXT_PUBLIC_*`, committed files, or browser storage.
- Keep real local environment files out of Git; `.gitignore` excludes `.env*` while allowing the safe `.env.example` template.
- If a backend or AI provider is added, keep credentials in server-only environment variables and call the provider from a server-side route or service.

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

## Checks and known limitations

The current GitHub Actions workflow installs dependencies and runs a production build. That is useful build validation, but it is not a substitute for automated tests, dependency vulnerability review, secret scanning, or manual security testing. Add those checks as backend functionality and project risk grow.

This document records the current design and minimum future requirements; it is not a claim that a formal penetration test has been performed.

## Reporting a vulnerability

Please report suspected vulnerabilities privately through the repository's GitHub Security tab / private vulnerability reporting, if enabled. Do not publish secrets, personal data, or exploit details in a public issue. If private reporting is unavailable, contact the repository maintainer privately through an established channel.
