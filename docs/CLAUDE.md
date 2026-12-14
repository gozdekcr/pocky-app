# Pocky

## What it is
An app for students who want to save money. It shows how many days each expense, made or planned, delays their savings goal.

## Stack
Vite + React, localStorage (no backend), deployed on Vercel.

## Pages
Header (all pages): app name, nav, "Send feedback" button (opens Web3Forms modal), language toggle.

1. Home
   - Net money this month (income − expenses − subscriptions)
   - Goal progress: how close I am to my savings goal, and total goal delay this month
   - Pie chart of spending by category
   - Quick add: amount + category chips below it (one-time expense)
   - After quick add, show how many days this expense delays the goal.
   - "What if I buy it?": enter a planned purchase, see delay in days before buying
2. Transactions
   - Add income with date (salary, allowance, scholarship)
   - Add subscriptions once (monthly or yearly); applied automatically each period
   - List of all income and expenses
3. Goals
   - Goal: name, target amount, target date, motivation note
4. Reports
   - Spending by month and year, by category
5. Settings
   - Dark / light mode, language, invisible spending threshold (default 300 TL)

## Goal delay
delay days = expense / (monthly saving / 30), rounded up.
If monthly saving is 0 or less, show a message instead of a number.
Used in Home: after quick add and in "What if I buy it?".

## Design
- Font: Lato. Corner radius: 16px.
- Simple, minimal, easy to use. Few elements per screen.
- Colors from docs/design-rules.md. Dark mode uses the dark variants defined there.
- Charts: Recharts, chart palette from docs/design-rules.md.

## Build order
1. Project setup + i18n + layout (header, nav, empty pages)
2. Quick add + Home summary
3. Goals + goal delay
4. Transactions (income with date)
5. Feedback modal (Web3Forms) → deploy → v1 (Wednesday)
6. Subscriptions, What if, Reports, Settings, dark mode

## How to work with me
- Work in small steps. One step = one feature or fix = one commit.
- Before writing code, tell me your plan in 3-5 bullets and wait for my OK.
- After each step, explain which files you changed and why, in plain language.
- Do not commit. I review and write commit messages myself.
- Keep the code simple enough that I can explain it.
- Allowed libraries: react-i18next, Recharts. Ask before adding anything else.

## Rules
- UI text follows docs/writing-rules.md.
- The app supports Turkish and English. Default language is Turkish.
- Use react-i18next for translations. Translation files: src/locales/tr.json and src/locales/en.json, with the same keys.
- Users switch language with a toggle in the header. Save the choice in localStorage.
- Never hardcode UI text in components. Every string goes through t().
- Colors and layout follow docs/design-rules.md.
- Handle empty and invalid input without crashing.
- Must work on mobile.
- No secret API keys in the repo (Web3Forms key is fine). No real personal data.
- Use i18next interpolation for values (e.g. "{{days}}") and plurals where needed (1 day / 3 days).
- Every list/screen has an empty state, and errors show a clear message.
- Add a favicon and share preview (Open Graph title, description, image).
- Currency is TL only, in both languages. No currency selector.
- Format: Turkish "1.840,50 TL", English "1,840.50 TL".

## Commands
[npm run dev / build — kurulumdan sonra ekle]