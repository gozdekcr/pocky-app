# Pocky

## What it is
An app for students who want to save money. Users set a weekly spending target and see each week marked on a grid, like GitHub's contribution graph.

## Stack
Vite + React, localStorage (no backend), deployed on Vercel.

## Pages
Header (all pages): app name, nav, "Send feedback" button (opens Web3Forms modal), language toggle.

1. Home
   - Net money this month (income − expenses − subscriptions)
   - This week's spending target: "64 TL of 100 TL spent"
   - Quick add: amount + category chips below it (one-time expense)
   - Savings goal progress
   - Pie chart of spending by category
   - After quick add, show how many days this expense delays the savings goal. (Thursday)
   - "What if I buy it?": enter a planned purchase, see delay in days before buying. (Thursday)
   Order on mobile: net money → weekly target → quick add → what if → savings goal → pie chart.
2. Transactions
   - Add income with date (salary, allowance, scholarship)
   - Add subscriptions once (monthly or yearly); applied automatically each period
   - List of all income and expenses
3. Goals
   - Savings goal: name, target amount, target date, motivation note
   - Weekly spending target: user sets an amount (e.g. 100 TL)
   - Target history grid, like GitHub's contribution graph. One square = one week.
4. Reports
   - Spending by month and year, by category
5. Settings
   - Dark / light mode, language

## Target history grid
- Week under target: purple
- Week over target: light gray
- No data: empty outlined square
- Current week: shown as in progress (e.g. partly filled or dashed outline)
- Hover / tap a square: show "8–14 Dec: 64 TL / 100 TL"
- Weeks start on Monday.
- Color is never the only signal; the tooltip always shows the numbers.

## Goal delay (Thursday)
delay days = expense / (monthly saving / 30), rounded up.
If monthly saving is 0 or less, show a message instead of a number.
Used in Home: after quick add and in "What if I buy it?".

## Design
- Font: Shantell Sans (weights 400, 500, 700). Corner radius: 16px.
- Simple, minimal, easy to use. Few elements per screen.
- Colors from docs/design-rules.md. Dark mode uses the dark variants defined there.
- Charts: Recharts, chart palette from docs/design-rules.md.

## Build order
1. Project setup + i18n + layout (header, nav, empty pages)
2. Quick add + Home summary
3. Weekly spending target + target history grid
4. Transactions (income with date)
5. Feedback modal (Web3Forms) → deploy → v1 (Wednesday)
6. Savings goal + goal delay + What if (Thursday)
7. Subscriptions, Reports, Settings, dark mode

## How to work with me
- Work in small steps. One step = one feature or fix = one commit.
- Before writing code, tell me your plan in 3-5 bullets and wait for my OK.
- After each step, explain which files you changed and why, in plain language.
- Do not commit. I review and write commit messages myself.
- Keep the code simple enough that I can explain it.
- Allowed libraries: react-i18next, Recharts, i18next, react-router. Ask before adding anything else.

## Rules
- UI text follows docs/writing-rules.md.
- The app supports Turkish and English. Default language is Turkish.
- Use react-i18next for translations. Translation files: src/locales/tr.json and src/locales/en.json, with the same keys.
- Users switch language with a toggle in the header or in Settings. Save the choice in localStorage.
- Never hardcode UI text in components. Every string goes through t().
- Use i18next interpolation for values (e.g. "{{amount}}") and plurals where needed (1 day / 3 days, 1 week / 3 weeks).
- Colors and layout follow docs/design-rules.md.
- Handle empty and invalid input without crashing.
- Every list/screen has an empty state, and errors show a clear message.
- Must work on mobile.
- Add a favicon and share preview (Open Graph title, description, image).
- Currency is TL only, in both languages. No currency selector.
- Format: Turkish "1.840,50 TL", English "1,840.50 TL".
- No secret API keys in the repo (Web3Forms key is fine). No real personal data.
- Categories (quick add chips and pie chart): Food, Transport, Shopping, Entertainment, Bills and subscriptions, Education, Other. Colors in docs/design-rules.md.

## Commands
- `npm install`: install dependencies
- `npm run dev`: start the dev server
- `npm run build`: production build into dist/
- `npm run preview`: serve the built app locally
- `npm run lint`: check the code with oxlint