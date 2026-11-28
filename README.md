# Hearth Ledger — a household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/wantakimax6/best-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/wantakimax6/best-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fbest--household--budget--site-blue)](https://github.com/wantakimax6/best-household-budget-site)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Hearth Ledger** is a working household budget site for the
[make.fun bounty **best-household-budget-site-20261126-1457**](https://make.fun/bounty/best-household-budget-site-20261126-1457)
("Make the best household budget site"). It runs entirely offline from static
files: vanilla JavaScript with no framework and no network requests, and
every figure on it is computed from the household's own data.

## The household

Maya and Tom Alden, November 2026. Take-home pay $5,240, spending $3,671.39
so far, $800 saved, $768.61 left with two days of the month to go. The site
follows their money through 39 real transactions, 9 category budgets,
4 savings goals and 9 recurring bills.

## What it does

- **Dashboard** — income, spending, savings and what's left, a donut of
  spending by category, budget health bars, bills still to pay and recent
  transactions.
- **Transactions** — the full list with search, category and type filters;
  add, edit and delete entries. The dashboard updates at once.
- **Budgets** — a monthly budget per category with progress bars and
  over/under figures; change any budget and the bars follow.
- **Goals** — savings goals with progress, one-tap $50 top-ups, custom
  amounts and a form to start a new goal.
- **Bills** — recurring bills with due dates, paid / due / overdue states
  and a button to mark each one paid.
- **Reports** — six months of income vs spending in a bar chart, November
  broken down by category, and plain-language insights.

Everything you change is saved in the browser (localStorage) — no account,
no cloud, no tracking. A "Reset demo data" link in the footer restores the
original November figures.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open http://localhost:8080 in a desktop browser or on a phone. `main.ts`
(Node 22) hands the site in: it copies `app/` and `screenshots/` to
`/output` and writes `/output/dossier.json`.

## Layout

- `app/index.html` — page shell, navigation, footer
- `app/style.css` — the whole design system
- `app/main.js` — hash router and every control's wiring
- `app/views.js` — one render function per section
- `app/data.js` — seed figures and the store (load, save, changes)
- `app/charts.js` — hand-drawn SVG donut and bar charts
- `app/format.js` — money and date formatting
- `screenshots/` — 4 real renders of the site (dashboard, transactions,
  reports, and the dashboard at a phone's size)
