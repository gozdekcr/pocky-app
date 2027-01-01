# Comparison

Two personal finance apps with live sites, tested on 13 December 2026.

## Finly
- Repo: https://github.com/dyrok/finly-personal-finance-tracker
- Site: https://finly-personal-finance-tracker.vercel.app
- Stack: React, Vite, localStorage

![Finly dashboard](../screenshots/comparison/finly-dashboard.png)

### What it does well
- Quick add is fast: type an amount, pick a category chip, done. No form to open.
- Ready-made categories with icons are shown as chips under the amount field.
- Recurring transactions are entered once and repeat automatically.
- Mobile view (tested in the browser at phone size): nothing overflows, the layout fits the screen.
- Empty and invalid amounts are blocked: an empty amount shows an error and is not added, letters can't be typed and a minus amount is not accepted. Simple to use and no bugs while testing.

![Finly quick add](../screenshots/comparison/finly-quick-add.png)
![Finly recurring rule](../screenshots/comparison/finly-recurring.png)

### Where it falls short
- The dashboard has four identical stat cards. Every number gets the same weight.
- The UI is in English but dates are in Turkish ("13 Aralık Pazar", "14 Kas").
- Currency is $ only, so it does not fit students in Turkey.
- "50pp" on the savings rate card is not clear to most users.

![Finly transactions with Turkish dates](../screenshots/comparison/finly-transactions.png)
![Finly monthly report](../screenshots/comparison/finly-report.png)

## SmartBudget
- Repo: https://github.com/PrthD/SmartBudget
- Site: https://smartbudget-frontend.onrender.com
- Stack: React, Express, MongoDB

### What it does well
- Savings goals have an optional target date and a note.
- Income can be set to repeat (weekly, every 2 weeks, monthly, yearly).
- Budget creation lists categories in rows, and empty rows are skipped.
- Mobile view (tested in the browser at phone size): no layout problems.
- Empty and invalid amounts are handled; I found no bugs while testing.

![SmartBudget new savings goal](../screenshots/comparison/smartbudget-savings-goal.png)
![SmartBudget add income](../screenshots/comparison/smartbudget-add-income.png)
![SmartBudget create budget](../screenshots/comparison/smartbudget-create-budget.png)

### Where it falls short
- The interface is crowded: sidebar, command menu, and many modals. It took me a while to find where to add things.
- "Suggest from history" needs past data, so it does not help a new user in their first month.

## What Pocky takes from them
- Quick add with category chips (Finly)
- Subscriptions entered once (Finly, SmartBudget)
- Goal with target date and note (SmartBudget)

## What Pocky does differently
In both apps, expenses and goals live on separate pages and do not affect each other. Pocky connects them: after every expense, it shows how many days the savings goal is delayed. Before buying something, the user can check the delay first. Pocky is built for students in Turkey: amounts are in TL and the app works in Turkish and English.