# The countdown ends on the contract's last day

**Date:** 2026-12-20 · **Branch:** `feat/20261220-countdown-contract-end` · **Released in:** not yet
**Implements:** `module-docs/apps/finan/SPEC.md` v0.11, §2.6 Information
**Change ID:** `20261220-countdown-contract-end`

## Summary
The countdown table of the Information tab ends on 2026-11-06, the last day of the contract, instead of 2026-11-20
(asked by the owner; the date was confirmed against the employer's letter). The total goes from 730 to 716 days. The
start stays 2024-11-20.

## Notes
The end date is already past. As before (`20261105-restore-countdown`), the table does not stop at the end: "remaining"
uses absolute differences, so it shows the days since the end and keeps growing.

## Release and rollback
`npm run bup`. Rollback: revert and deploy.

## Verification
Pending.

## Version history
| Date | Change |
|---|---|
| 2026-12-20 | Created |
