# Security testing record — 2026-12-31

## Scope and method

A limited, non-destructive baseline check was run against the production site at `https://32-blond.vercel.app` and against a clean clone of the public `main` branch. No credentials were guessed, no authenticated areas were accessed, no data was modified, and no denial-of-service, destructive, or exploit-payload testing was attempted.

## Results

- `npm ci` completed successfully.
- `npm audit --audit-level=high` reported **0 vulnerabilities** in the installed dependency tree at the time of testing.
- The checked-in lockfile currently pins Next.js 16.5.3. The earlier build record reported Next.js 16.5.1 and 311 generated static pages; rerun `npm ci` and `npm run build` to refresh the recorded build result against the current lockfile.
- The following production routes returned HTTP 200: `/`, `/gu`, `/my-trip`, `/destinations/surat-city`, and `/ai-assistant`.
- `/robots.txt` and `/sitemap.xml` returned HTTP 200.
- The tested production responses included HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and the configured `Permissions-Policy`.
- `TRACE`, `PUT`, and `DELETE` requests to the home route returned HTTP 405.
- The tested paths `/.env`, `/package.json`, `/next.config.mjs`, `/.git/config`, and `/server.js` returned HTTP 404.
- The unconfigured `/.well-known/security.txt` path previously returned HTTP 404; this PR adds a disclosure file.
- The production response includes `Content-Security-Policy-Report-Only`, which is non-enforcing and does not block resources. A real browser-based CSP violation review is still required before enforcing CSP.

## Repository security settings not verified

The GitHub branch endpoint reports `main` as unprotected (`protected: false`) and no required status checks. The connected GitHub integration exposes repository settings as read-only and does not provide the administrative write access needed to enable Secret Scanning, Push Protection, or branch protection. Their current account-level feature states could not be independently read through this integration. Do not assume those controls are enabled.

Recommended repository-owner actions in GitHub Settings:
1. Under **Code security and analysis**, enable **Secret Protection / Secret scanning** and **Push protection** if available for this repository and plan.
2. Under **Rules**, protect `main`: require pull requests, require the CI and CodeQL checks, block force pushes, and block branch deletion.
3. Review any existing public-history secret alerts and rotate any exposed credential immediately.

## Limitations

This was a limited baseline check, **not a formal penetration test**. It did not include authenticated testing, a full browser crawl, fuzzing, dependency source review, cloud configuration review, secret scanning of all Git history, or exploitation attempts. A browser engine was unavailable in the test sandbox, so CSP report-only violations were not collected from an actual browser. No claim is made that the application is vulnerability-free or security-certified.
