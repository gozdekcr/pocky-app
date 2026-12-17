# <img src="public/favicon.png" alt="" width="36" /> Pocky

For students who want to save money but lose track of where it goes: set a weekly spending target and see every week marked on a grid, like GitHub's contribution graph.

**Live:** https://pocky-app.vercel.app · Turkish and English · free, no sign-up

![Pocky home page](docs/screenshots/before-after/after-home.png)

| Dark mode | Goals and target history |
| --- | --- |
| ![Home page in dark mode](docs/screenshots/home-dark.png) | ![Goals page with the weekly target, target history and savings jar](docs/screenshots/goals.png) |

---

## Why?

Money runs out before the month ends, and it is hard to say where it went. Usually it is not one big purchase but many small ones that nobody counts.

The two budget apps I tested ([comparison](docs/comparison.md)) show lists and charts of numbers. Pocky asks one question each week: did I stay under the amount I set? Each answer becomes a square, so after a few weeks the pattern is easy to see.

## What's inside

- **Weekly spending target:** set an amount, see how much you have spent this week and how much is left.
- **Target history grid:** one square per week for the last 52 weeks. Green means you stayed under the target, gray means you went over, and the dashed square is the current week. Tap a square to see the dates and amounts.
- **Quick add:** type an amount, pick a category, done. Works for expenses and income.
- **Savings jar:** set a goal with a target date. The jar fills as you add money, and you can take money out.
- **"Alırsam ne olur?" (What if I buy it?):** enter a price before you buy something and see how many days it delays your savings goal.
- **Simulator:** make named plans (for example a New Year plan), list what you would buy and see what is left of this month's net money. Plans never change your real balance.

  ![Simulator with a plan card](docs/screenshots/simulator.png)

- **Transactions:** add income and expenses with a date, and delete them.
- **Subscriptions:** add them once (monthly or yearly). Tap one to change its price or end it.
- **Reports:** income, spending and what is left, by month or year, with a category breakdown.
- **Dark mode and two languages:** Turkish and English. Amounts are always in TL.
- **Anonymous feedback:** the envelope button in the header sends a message without a name or email.

Your data stays in your browser (localStorage). There is no account and nothing is sent to a server, except the feedback messages you choose to send. Clearing your browser data deletes it.

## How the goal delay is calculated

```
daily saving needed = (goal amount − saved so far) / days left until the target date
delay in days       = price / daily saving needed   (rounded up)
```

Example: 41.000 TL left and 128 days to go means about 320 TL a day. A 2.000 TL purchase delays the goal by 7 days.
If there is no goal, the goal is reached, or the target date has passed, Pocky shows a message instead of a number. The code is in [`src/goalDelay.js`](src/goalDelay.js).

![What if I buy it card showing a 3-day delay](docs/screenshots/what-if.png)

## Before / after

| Before | After |
| --- | --- |
| ![Home page before the redesign](docs/screenshots/before-after/before-home.png) | ![Home page after the redesign](docs/screenshots/before-after/after-home.png) |

The redesign follows a reference image I described to ChatGPT ([`docs/design/reference-home.png`](docs/design/reference-home.png)). I changed parts of it: the weekly grid replaced its bar chart, the category list was fixed, and there is no fake greeting or motivational text.

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/gozdekcr/pocky-app.git
cd pocky-app
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | starts the app at http://localhost:5173 |
| `npm run build` | builds the site into `dist/` |
| `npm run preview` | serves the built site locally |
| `npm run lint` | checks the code with oxlint |

No API keys are needed. The Web3Forms key for the feedback form is public by design.

## Built with

React and Vite, React Router, react-i18next for the two languages, Recharts for the charts, Web3Forms for anonymous feedback. Hosted on Vercel.

## Project structure

```
src/
├── pages/          # Home, Transactions, Goals, Simulator, Reports, Settings
├── components/     # QuickAdd, TargetGrid, SavingsJar, WhatIfCard, modals and forms
├── locales/        # tr.json and en.json (every UI text lives here)
├── goalDelay.js    # goal delay calculation
├── storage.js      # reading and writing localStorage
└── format.js       # TL and date formatting for each language
docs/               # design and writing rules, comparison, screenshots
CLAUDE.md           # rules and build plan for Claude Code
```

## How I used AI

- **Code:** Claude Code wrote the code from my prompts, step by step. The plan, pages and rules are in [`CLAUDE.md`](CLAUDE.md), which I wrote and kept updating.
- **Design:** ChatGPT drew the reference design, the logo and the share preview from my description.
- **Decisions:** the idea, the features, the colors and what to change after testing were mine.

## Notes

- [Comparison with two similar apps](docs/comparison.md)
- [Design rules](docs/design-rules.md) and [writing rules](docs/writing-rules.md)
- [AI slop examples](docs/slop-examples.md)

## Future ideas

- Compare two or three simulator plans side by side
- Pocky Journal: a small notebook with a wishlist and notes
- Choose a weekly or monthly target for the grid
- Jar history: a list of money added to and taken out of the jar
- Cards: add your cards, see the balance on each and the total on Home
- Spending insights: weekly and monthly comparisons by category

## License

[MIT](LICENSE)
