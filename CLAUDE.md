# Pocky

## What it is
An app for students who want to save money. Users set a weekly or monthly spending target and see each week or month marked on a grid, like GitHub's contribution graph.

## Stack
Vite + React, localStorage (no backend), deployed on Vercel.

## Pages
Header (all pages): "Pocky" wordmark (Fraunces) with one sparkle, nav items with icons (active item is a
navy pill), then on the right: round envelope button (opens the Web3Forms feedback modal), moon / sun
button (dark / light mode, saved in localStorage, first visit follows the device), language button.
On mobile the nav moves to a bar at the bottom (icon above the label). Settings is not in the
bottom bar on mobile: a gear button in the header (next to the language button) opens it.

1. Home
   - Net money this month (income − expenses − subscriptions): large, at the top, not in a card.
     No income this month: a note under it. Nothing added yet: "add income to see your net amount";
     only expenses: says the net is negative because no income was added yet.
   - This week's (or this month's, see Settings) spending target: "64 TL of 100 TL spent"
     Shown as a big "196,50 TL" with a smaller "/ 1.000,00 TL" next to it, then the progress bar.
   - Quick add (one-time expense or income):
     - Two tabs: "Harcama" / "Gelir".
     - Big amount field with "TL" inside it.
     - Chips with a small inline SVG icon (Harcama: our categories; Gelir: Maaş, Harçlık, Burs).
       The first chip is selected until the user picks another.
     - Date row below the chips, default today ("Bugün, 15 Ara"), tap to change. No future dates.
     - Button is disabled and says "Tutar gir" until a valid amount is entered, then "Ekle".
   - Savings jar (savings goal), title "Birikim kavanozun": inline SVG glass jar that fills with
     coins from bottom to top by the saved percentage. Percentage and amounts are also shown as
     text. "Add money" button opens a modal to increase the saved amount (validated; not saved
     as an expense).
     Home shows only one jar: the one chosen in Goals ("Ana sayfada göster"), or the first one.
   - Target history grid (same component as Goals)
   - Pie chart of spending by category
   - After quick add, show how many days this expense delays the savings goal. (Thursday)
   - "What if I buy it?": enter a planned purchase, see delay in days before buying. (Thursday)
   - Recent transactions: last 5, with "Tümünü gör" linking to Transactions.
   Look: docs/design/reference-home.png. Every page is 1400px wide, like the header.
   Desktop (≥900px):
   - Top of left + middle: big Fraunces heading (home.heading, "Paranla aranı iyi tut." for now).
   - Left: wide, short navy balance banner (tilted top edge) → target card → donut chart with category list.
   - Middle: savings jar card (glass jar with lid, ribbon and tag; gold coins fill by percent).
   - Below left + middle: the target history grid as a soft blue band.
   - Right: quick add (navy title band with a wavy edge, red button) → "What if I buy it?" → recent transactions.
   The left column and the jar end on the same line; extra height goes to the donut card or the
   jar drawing, never to empty space inside a card.
   Mobile (one column): heading → balance → quick add → what if → target card → savings jar →
   donut → grid band → recent transactions.
   No row of identical stat cards.
All pages: big Fraunces h1 title, same cards, colors, icons, buttons and chips as Home.
Forms (add income, add subscription, savings goal) open in modals; the page shows lists and summaries.

2. Transactions
   - Add income with date (salary, allowance, scholarship) and expenses ("Harcama ekle")
   - Add subscriptions once (monthly or yearly); applied automatically each period
     (src/subscriptions.js: charges are worked out every time, never saved).
   - Subscriptions can be edited: tap a row (first letter in a circle, name, next payment, price,
     chevron) to open a modal with name, price, period and next payment date. A new price applies
     from the next payment on; past payments keep the old price (pastPeriods).
     "Aboneliği bitir" is in that modal and asks first.
   - List of all income and expenses
   Title row: h1 with "Gelir ekle", "Harcama ekle" and "Abonelik ekle" buttons (each opens a modal).
   Desktop: all transactions on the left (wider), subscriptions on the right.
   Mobile (one column): subscriptions → all transactions. Rows have a round category icon.
3. Goals
   - Savings jars: up to 6 savings goals (MAX_JARS in src/jarColors.js). Each has a name, target
     amount, saved so far, target date, motivation note and a color (Lacivert, Mavi, Gül, Şeftali,
     Altın, Adaçayı; default Lacivert). The color changes the jar's lid, water and progress bar.
     Shown as the same savings jar card as Home, with the jar's name as the title.
     A dashed "Yeni kavanoz" card comes first (at 6 jars it is disabled and says why).
     The jar on Home has an "Ana sayfada" label; the others have an "Ana sayfada göster" button.
     Deleting the jar on Home moves Home to the first jar left.
     "Hedef belirle" / "Hedefi düzenle" opens the form in a modal (also on Home, no page change);
     deleting asks for confirmation first.
     Saved as "pocky-savings-goals" (list) and "pocky-home-goal" (id). The old single goal
     ("pocky-savings-goal", also in old backup files) becomes the first jar when loaded.
   - Spending target: user sets an amount (e.g. 100 TL) for this week or this month, whichever
     period is chosen in Settings.
   - Target history grid, like GitHub's contribution graph. One square = one week or one month.
   Layout: savings jars on top (cards in rows of 2–3, "Yeni kavanoz" first), then the target
   form (a card, not a modal) and the target history band side by side.
   Mobile (one column): jars → target form → grid.
4. Reports
   - "Monthly" / "Yearly" switch; arrows move back in time (the future can't be chosen).
   - Month: income / spending summary and the category donut, side by side on wide screens.
   - Year: the same two on the left, a stacked bar chart by month (category colors) on the right.
   - Subscription charges count as expenses. Mobile: one column.
5. Settings
   - Appearance (light / dark) and language: used and saved right away, no "Save" button.
     The user's choice stays even if the device setting is different.
   - Spending target: "Weekly" / "Monthly" (localStorage "pocky-target-period", default weekly).
     Home's target card and the Goals form follow it. Weekly and monthly targets are saved apart
     ("pocky-targets-week", "pocky-targets-month"); switching never deletes either.
   - "Your data" card (src/components/DataSettings.jsx). Each action asks first in a window:
     - Download my data: a .json file ("pocky-yedek-YYYY-MM-DD.json") with everything Pocky saved.
     - Load my data: picks that .json file, shows what's in it (counts), then replaces the data on
       this device (warns if there is data). Not a Pocky file, empty or over 5 MB: an error, nothing
       changes. Broken entries are skipped. Theme and language are not taken from the file.
     - Reset my data: deletes transactions, subscriptions, targets, savings jars and plans.
       Theme, language and "tour seen" stay. Suggests downloading first.
     - After load / reset the page opens Home again, so every page shows the new data.
     - Note under the buttons: data is stored only on this device and never sent to a server.
   - "Help" card: "Show the tour again" opens the how-to-use tour.
   Wide screens: the cards two per row. Mobile: one column.
6. Simulator ("Simülatör" / "Simulator", in the nav after Goals)
   - Spending plans: "what if" lists. Plans never change real transactions, the balance or the goal;
     they are only saved as plans (localStorage "pocky-plans").
   - A plan has a name (e.g. "Yılbaşı planı", "Ocak ayı harcama planı") and items (name + amount).
     Many plans can exist. Plans can be created, renamed, edited and deleted (delete asks first).
   - Under each plan: plan total, and what is left = this month's net money (the same number as
     Home) − plan total. If it goes below zero, say so in words.
   - Compare: a "Karşılaştır" button (only with 2+ plans) shows a checkbox on each plan card; tick 2–3
     plans (at most 3) to see a table: one column per plan, rows = item count, plan total, left.
     The plan that leaves the most gets a star and "En çok kalan", and a sentence says it in words.
     The choice is not saved and never changes the plans.
   Look: docs/design/simulator-plans.png and simulator-plan-detail.png: paper-clipped plan cards with
   a colored name label; inside a plan, the item table and a note-paper summary box. Only for the look:
   don't copy their texts or numbers. A dashed "new plan" card comes first.
   Creating and editing open in a modal. Mobile: one column.
   This is not the journal ("Pocky Günlüğü"); the journal is a separate feature for later.

## How-to-use tour (src/components/Onboarding.jsx)
- Opens by itself on the first visit when there is no data and it wasn't seen before
  (localStorage "pocky-onboarding-seen"). Settings → Help can open it again any time.
- A modal with one step at a time: drawing, "Step 2 / 5", title, one sentence, dots.
  "Skip", "Back", "Next"; the last step says "Let's start". ← / → also move between steps.
- Steps: welcome, add expenses / income, spending target, savings jars + Simulator, your data.
  To add a step: add it to STEPS and its texts to both locale files.
- Closing it in any way (Skip, Close, Esc, last step) marks it as seen. Not shown again after
  a reset or after loading a file.

## Errors and storage problems
- Every save returns true / false; a failed save shows a message where it happened
  (e.g. "the plan was created but couldn't be saved in this browser").
- src/storage.js also tracks why, and src/components/StorageBanner.jsx shows a strip at the top of
  every page (only the most important one):
  1. blocked: the browser doesn't allow saving (checked once at start, and on every failed save).
  2. full: the browser's storage is full (cleared after the next successful save).
  3. unreadable: some saved data was broken; only the readable part is shown. Can be closed.
     Broken entries stay in localStorage until that list is saved again.
- Saved records are checked when loading (e.g. dates must be "YYYY-MM-DD"), so broken data can't
  crash a page.
- If a page still crashes: src/components/ErrorBoundary.jsx shows "Something went wrong" with a
  "Reload the page" button instead of a white page. The header still works, and moving to another
  page starts fresh.
- The only network request is the feedback form (Web3Forms); it has its own "no connection" message.

## Target history grid
- A "Weekly | Monthly" switch on top shows either history with one tap. It starts with the period
  chosen in Settings; switching is only for looking (not saved, doesn't change Settings).
- Weekly: the last 52 weeks (13 × 4). Monthly: the last 12 months, in one row.
- Periods live in src/period.js (WEEK, MONTH in PERIODS); the helpers take the period.
- Week (or month) under target: green (#50C878)
- Week over target: light gray
- No data: empty outlined square
- Current week: shown as in progress (e.g. partly filled or dashed outline)
- Hover / tap a square: show "8–14 Dec: 64 TL / 100 TL" (month: "December 2026: 640 TL / 1,000 TL")
- Weeks start on Monday.
- Color is never the only signal; the tooltip always shows the numbers.

## Goal delay (Thursday)
daily saving needed = (goal target − saved amount) / days left until the goal's target date.
delay days = price / daily saving needed, rounded up. Code: getGoalDelay() in src/goalDelay.js,
the same function for quick add and "What if I buy it?". Both use the jar shown on Home.
The target date itself counts as 1 day left. This month's income doesn't matter here.
No goal, goal reached, or target date passed: a message instead of a number.
- "What if I buy it?": shows the message for all three, without the price box.
- Quick add: only for expenses. Shows the "date passed" message; says nothing when there is
  no goal or it is reached (so the same hint doesn't repeat after every expense).
Under the number: "you need to save X a day (Y left, N days)".

## Design
- Fonts: Fraunces (weight 600) only for page titles (h1) and the "Pocky" wordmark;
  system font stack (-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif) for everything else.
  Corner radius: 16px.
- Look: docs/design/reference-home.png (cream, navy, soft blue, pink, a few sparkles).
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
8. Simulator: (a) plans: create, rename, edit, delete; (b) compare 2–3 plans
9. Settings: download / load / reset data; how-to-use tour
10. Clear errors for storage problems and page crashes
11. Monthly target: (a) weekly / monthly choice in Settings; (b) Weekly | Monthly switch on the grid
12. Many savings jars with colors; one chosen for Home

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
- All saved data goes through src/storage.js (keys start with "pocky-"). New data needs a loader that
  checks every entry, and it must be added to download / load / reset.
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