# The menu shows Cyfer only with a session

**Date:** 2027-01-01 · **Branch:** `feature/20270101-finan-menu-cyfer` · **Released in:** https://finan.animecream.com, 2027-01-01, sw 2.1.57, from the branch for the owner's phone test (PR #24)
**Implements:** `module-docs/apps/finan/SPEC.md` v0.13 — §2.1, M1–M3; `design/Menu.dc.html`
**Change ID:** `20270101-finan-menu-cyfer`

## Summary
The link to Cyfer showed in the menu even on the login screen. Now it shows only with a session, as in AnimeCream's menu.
Asked by the owner (P17). The link to AnimeCream, a public site, stays always.

## Notes
- The rule is the one of `animecream-react`'s `Menu.jsx`: `isSessionNeeded` on the item and a filter on the list.
- **It is tidiness, not protection.** Cyfer asks for its own user and password, and its address is still in the bundle.
- Without a session, the owner can still open Cyfer by typing its address (recovery, `module-docs/apps/bitacora/recovery/README.md`).

## Files
`src/components/Menu/Menu.jsx`, `src/components/Menu/__tests__/Menu.test.jsx` (new case M1–M3; the "click inside" case uses the
AnimeCream link, since it runs without a session).

## Release and rollback
Front only: `npm run bup`. Rollback: revert and deploy.

## Version history
| Date | Change |
|---|---|
| 2027-01-01 | Created and built. Lint; 366 unit tests, coverage 100%; Playwright 10/10 on the local API and database. On an emulated phone with a mocked API: no Cyfer on the login screen, Cyfer with a session, gone after logging out |
| 2027-01-01 | Deployed from the branch, approved by the owner: `/version.json` serves `e30f412`, sw 2.1.57, the page, service worker, JS and CSS match the build, smoke 5/5; M1–M3 checked on the live site with a mocked API. Waits for the owner's phone test |
| 2027-01-01 | The owner tried it on the phone: it works |
| 2027-01-01 | PR #24 merged (`60ba95b`) after CI passed on `f116f93`; branch deleted. Production keeps `e30f412`, whose app code is the same as `main` |
