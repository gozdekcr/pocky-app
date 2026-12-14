# Pocky

## What it is
An app for students who want to save money. It shows how many days each expense, made or planned, delays their savings goal.

## Stack
Vite + React, localStorage (no backend), deployed on Vercel.

## Core features
1. Monthly income, expenses by category, savings goal.
2. Category budget overrun warnings.
3. Goal delay: show how many days an expense delays the savings goal.
   Formula: delay days = expense / (monthly saving / 30), rounded up.
   If monthly saving is 0 or less, show a message instead of a number.
4. "What if I buy it?": simulate a planned purchase before buying (same calculation as 3).
5. Invisible spending: total of expenses under a user-set threshold (default 300 TL).
6. Anonymous feedback box (Web3Forms). Only a message field, no name or email.

## How to work with me
- Work in small steps. One step = one feature or fix = one commit.
- Before writing code, tell me your plan in 3-5 bullets and wait for my OK.
- After each step, explain which files you changed and why, in plain language.
- Do not commit. I review and write commit messages myself.
- Keep the code simple enough that I can explain it. No extra libraries without asking.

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

## Commands
[npm run dev / build — kurulumdan sonra ekle]