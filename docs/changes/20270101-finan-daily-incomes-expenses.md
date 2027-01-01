# The daily balance table shows the day's incomes and expenses

**Date:** 2027-01-01 · **Branch:** `feature/20270101-finan-daily-incomes-expenses` · **Released in:** https://finan.animecream.com, 2027-01-01, sw 2.1.56, from the branch for the owner's phone test (PR #23)
**Implements:** `module-docs/apps/finan/SPEC.md` v0.12.1 — §2.5, K2, K4–K6; `design/Balance.dc.html`
**Change ID:** `20270101-finan-daily-incomes-expenses` (procedure: `module-data/docs/changes/20270101-finan-daily-incomes-expenses.md`)

## Summary
The daily table of the Balance tab had date, balance and total. It now has date, incomes, expenses and total.
Asked by the owner: the balance alone hides what moved that day. The first version kept the balance as a fifth column; the
owner found it too tight on the phone and took it out (P16).

## Notes
- **The columns are named in `orderColumnsList`,** not taken in the order the API sends them. With the procedure of before
  the change, or with data cached offline from before it, every amount stays under its own heading and the two new
  columns show 0.00 until the next load.
- The API does not change: it passes the rows through. Its fallback query, used only when the procedure fails, returns no
  incomes, expenses or balance; it was already incomplete.
- **The balance is hidden only here:** the procedure still returns `dayly_difference`, and the API is untouched. Selecting the
  income and the expense of a day gives it, as a net.
- **Width on a phone,** with the owner's amounts: 338 px, so it fits without sliding at 390 and 412 px; at 360 px the last
  decimal of the total is cut (8 px). With the balance it was 419 px.

## Verification
Lint and build pass; 365 unit tests, coverage at 100%. Playwright on the local API and a fresh copy of production: 10/10,
with a new read-only test that checks that the incomes and expenses of each row explain the change of the total
(`chart-currency.spec.js`). After taking the balance out: lint, the 365 unit tests and that spec again (3/3).

## Release and rollback
After `module-data`. The `public/sw.js` bump is in this branch: from `main`, `npm run build && npm run up`. Rollback:
revert and deploy.

## Version history
| Date | Change |
|---|---|
| 2027-01-01 | Created, built and verified locally |
| 2027-01-01 | Deployed from the branch after the procedure: `/version.json` serves `d412916`, sw 2.1.55, the bundle matches the build, smoke 5/5. Waits for the owner's phone test |
| 2027-01-01 | After the owner's phone test: without the balance column (SPEC v0.12.1, P16). Deployed from the branch: `/version.json` serves `4ddfa78`, sw 2.1.56, the bundle matches the build, smoke 5/5 |
| 2027-01-01 | PR #23 merged (`5789cee`), branch deleted. The owner checked the table on the phone. |
