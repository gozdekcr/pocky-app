# How Pocky works

Pocky is a React app built with Vite. There is no server: all data is kept in the browser's localStorage. The site is on Vercel, and every push to `main` publishes a new version.

## Main flow

1. **The app opens.** `main.jsx` starts React. `i18n.js` reads the saved language (Turkish by default). `App.jsx` loads all data from localStorage through `storage.js` and keeps it in state, so every page sees the same numbers.
2. **The user adds an expense.** In Quick add on the Home page (`QuickAdd.jsx`), `parseAmount()` in `format.js` checks the amount (no empty, zero, negative or text values). `App.jsx` adds the expense to the list and `saveTransactions()` writes it to localStorage.
3. **Subscriptions are counted automatically.** `subscriptions.js` turns every subscription into charges up to today. `App.jsx` adds them to the transactions, so net money, the weekly target and the charts include them without extra code.
4. **The weekly target and the grid update.** `period.js` splits dates into weeks that start on Monday and adds up the spending of each week. `TargetGrid.jsx` colors one square per week for the last 52 weeks.
5. **The savings goal and the goal delay.** `JarDrawing.jsx` fills the jar by the saved percentage on the savings jar card (`SavingsJar.jsx`). `goalDelay.js` calculates how many days a price pushes the goal back. Quick add and the "What if I buy it?" card (`WhatIfCard.jsx`) both use this one function.
6. **Simulator plans.** `Simulator.jsx` and `PlanForm.jsx` create named plans. `plans.js` adds up a plan and compares it with this month's net money. Plans are saved under their own key (`pocky-plans`) and never change the real transactions.

## Which file does what

| File | What it does |
| --- | --- |
| `src/App.jsx` | Holds all data, the routes (pages) and the functions that change data |
| `src/storage.js` | Reads and writes localStorage; skips broken saved data instead of crashing |
| `src/format.js` | TL and date formatting for each language, amount checking |
| `src/period.js` | Everything about weeks: week start, week keys, spending per week |
| `src/goalDelay.js` | The goal delay calculation |
| `src/subscriptions.js` | Turns subscriptions into monthly or yearly charges, keeps old prices when the price changes |
| `src/plans.js` | Simulator plan totals and this month's net money |
| `src/i18n.js`, `src/locales/` | Turkish and English texts. No text is written directly in the components |
| `src/pages/` | Home, Transactions, Goals, Simulator, Reports, Settings |
| `src/components/` | Pieces used on the pages: QuickAdd, TargetGrid, SavingsJar, forms, modals |

## Two technical decisions

**1. localStorage instead of a backend.**
Pocky has no account and no server. It is free to host, there is nothing to sign up for, and nobody's money data sits on a server. The downside: data stays on one device and is lost if the browser data is cleared. Settings has an option to download and delete the data.

**2. The goal delay is based on the goal, not on monthly income.**
`daily saving needed = (goal − saved) / days left`, then `delay = price / daily saving needed`.
This way the same price gives the same answer on any day of the month, and it answers a real question: can I still reach my goal on time?

## Where AI wrote something and I changed it

The first version of the goal delay used this month's net money as the daily saving: `delay = price / (net this month / 30)`. With 101.000 TL net in my test data, almost nothing delayed the goal, and the result changed depending on the day of the month. I changed the formula to use the goal amount and the target date instead (commit `bab30f0`).
