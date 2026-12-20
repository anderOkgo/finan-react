# The countdown ends on the contract's last day

**Date:** 2026-12-20 · **Branch:** `feat/20261220-countdown-contract-end` · **Released in:** https://finan.animecream.com, 2026-12-20, sw 2.1.53 (PR #21)
**Implements:** `module-docs/apps/finan/SPEC.md` v0.11, §2.6 Information
**Change ID:** `20261220-countdown-contract-end`

## Summary
The countdown table of the Information tab ends on 2026-11-06, the last day of the contract, instead of 2026-11-20
(asked by the owner; the date was confirmed against the employer's letter). The total goes from 730 to 716 days. The
start stays 2024-11-20.

## Notes
The end date is already past. As before (`20261105-restore-countdown`), the table does not stop at the end: "remaining"
uses absolute differences, so it shows the days since the end and keeps growing. The owner chose to keep it running (2026-12-20).

## Release and rollback
`npm run bup`. Rollback: revert and deploy.

## Verification
Lint, unit (362 tests, 100% coverage) and build pass; a new test fixes both dates. E2E not run: Docker and the local API were
off. In production: `index.html`, `sw.js` and the bundle match the build, the bundle has 11/06/2026, and `npm run smoke`
gives 5/5. The table itself was not seen on screen, since it needs the owner's login.

## Version history
| Date | Change |
|---|---|
| 2026-12-20 | Created and released |
