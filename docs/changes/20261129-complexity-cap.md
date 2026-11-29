# Complexity cap of 10 with a per-file ratchet

**Date:** 2026-11-29 · **Branch:** `chore/complexity-cap`
**Implements:** not from an app SPEC; `module-docs/DEVELOPMENT-PROCESS-HISTORY.md`, proposal `20261129-playbook-v2.13-ub-mode`, item 3
**Change ID:** `20261129-complexity-cap`

## Summary
ESLint now fails any function in `src/**` whose cyclomatic complexity is above 10
(`complexity: ['error', 10]`). Three files already had functions above 10; each gets a ceiling at its
2026-11-29 maximum, so it cannot get worse. Lint config only: no source file changes.

## Context
The playbook proposal (item 3) asks the fronts to keep every function at complexity 10 or less. With
100 % coverage, that is the same as CRAP < 10. Finanz already has a 100 % coverage threshold.

## Decisions
- **D1 — Cap 10 for all `src/**/*.js` and `src/**/*.jsx`.**
- **D2 — Ratchet.** Per-file ceilings at each file's 2026-11-29 maximum:
  `src/components/Form/Form.jsx` 15, `src/helpers/nativeValidation.js` 15, `src/helpers/helpHttp.js` 11.
  When a refactor lowers a file's maximum, lower its ceiling; at 10, remove the file from the list.

## Discarded alternatives
- **Refactor all the functions now:** too costly for code that works and is tested.
- **A plain file exemption:** those files would grow unchecked; the ceiling keeps them from getting worse.

## Files modified
`.eslintrc.cjs` (two new `overrides` entries plus the helpHttp ceiling), `docs/changes/20261129-complexity-cap.md`.

## Verification
- `npm run lint`: exit 0.
- Negative control (synthetic code through `npx eslint --stdin --stdin-filename <path>`):
  `src/new-file.js` at complexity 11 fails; `src/helpers/nativeValidation.js` at 15 passes and at 16
  fails; `src/helpers/helpHttp.js` at 12 fails.

## Pending
None in code. The playbook v2.13 text lives in `module-docs`.

## Version history
| Date | State | Proof |
|---|---|---|
| 2026-11-29 | Built on `chore/complexity-cap` (`4c7001c`): `npm run lint` exit 0, `npm test` 40 files, 361/361 | commands above |
| 2026-11-29 | CI `Lint, test, and build` green on `4c7001c`; PR #18 merged with a merge commit (`fba1c9e`), authorized by the owner naming the PR. Lint config only: nothing to deploy | `gh pr view 18` shows `MERGED` |
