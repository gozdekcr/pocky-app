# <img src="public/favicon.png" alt="" width="36" /> Pocky

For students who want to save money but lose track of where it goes: set a weekly or monthly spending target and see each week or month marked on a grid, like GitHub's contribution graph.

**Live:** https://pocky-app.vercel.app · Turkish and English · free, no sign-up

![Pocky home page](docs/screenshots/before-after/after-home.png)

| Dark mode | Goals and target history |
| --- | --- |
| ![Home page in dark mode](docs/screenshots/app/home-dark.png) | ![Goals page with the weekly target, target history and savings jar](docs/screenshots/app/goals.png) |

---

## Why?

Money runs out before we even realize it. We don't even understand where it went. Small expenses add up, making it difficult to track money and save.

The two budget apps I tested ([comparison](docs/research/comparison.md)) show lists and charts of numbers. In Pocky, a spending target is set for each week or each month. Depending on whether you stay below or exceed the selected target at the end of that week or month, there is a colorful target history table. You can easily track your spending there.

## What's inside

- **Weekly or monthly spending target:** choose weekly or monthly in Settings, set a target and track your spending through the colors on the graph. Weekly and monthly targets are saved separately, so switching never deletes either one.
- **Target history grid:** one square per week (last 52 weeks) or per month (last 12 months), with a Weekly | Monthly switch on top. Green means you stayed under the target, gray means you went over, and the dashed square is the current week or month. Tap a square to see the dates and amounts.
- **Quick add:** type an amount, pick a category, done. Works for expenses and income.
- **Savings jars:** make a jar for each thing you are saving for, each with its own color and target date. A jar fills as you add money, and you can take money out. Choose which jar shows on Home.

  ![Two savings jars on the Goals page](docs/screenshots/app/jars.png)

- **What if I buy it?:** enter a price and see how many days buying it would delay your savings goal.
- **Simulator:** make named plans, you can add a list of expenses with their prices. Create multiple plans and compare them. Plans won't affect real balance.

  ![Simulator with a plan card](docs/screenshots/app/simulator.png)

- **Transactions:** add income and expenses with a date, and delete them.
- **Subscriptions:** add them once (monthly or yearly). Tap one to change its price or end it.
- **Reports:** income, spending and what is left, by month or year, with a category breakdown.
- **Dark mode and two languages:** Turkish and English. Amounts are always in TL.
<<<<<<< HEAD
- **Anonymous feedback:** send a message from the envelope button. It doesn't ask for your name or email.
=======
- **Anonymous feedback:** send a message from the envelope button.
>>>>>>> 64b91f0785708478609b62d74e2c01a6ce081c51

Your data stays in your browser (localStorage). There is no account and nothing is sent to a server, except the feedback messages you choose to send. Clearing your browser data deletes it.

## How the goal delay is calculated

```
daily saving needed = (goal amount − saved so far) / days left until the target date
delay in days       = price / daily saving needed   (rounded up)
```

Example: 41.000 TL left and 128 days to go means about 320 TL a day. A 2.000 TL purchase delays the goal by 7 days.
If there is no goal, the goal is reached, or the target date has passed, Pocky shows a message instead of a number. The code is in [`src/goalDelay.js`](src/goalDelay.js).

![What if I buy it card showing a 3-day delay](docs/screenshots/app/what-if.png)

## Before / after

| Before | After |
| --- | --- |
| ![Home page before the redesign](docs/screenshots/before-after/before-home.png) | ![Home page after the redesign](docs/screenshots/before-after/after-home.png) |
| ![Goals page before the redesign](docs/screenshots/before-after/before-goals.png) | ![Goals page after the redesign](docs/screenshots/app/goals.png) |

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

- [Comparison with two similar apps](docs/research/comparison.md)
- [Design rules](docs/rules/design-rules.md) and [writing rules](docs/rules/writing-rules.md)
- [AI slop examples](docs/research/slop-examples.md)
- [Feedback I got and what I changed](docs/project/feedback.md)
- [Slop audit: what I fixed](docs/project/slop-audit.md)
- [How the code works](docs/project/how-it-works.md)

## Future ideas

- Pocky Journal: a small notebook with a wishlist and notes
- Jar history: a list of money added to and taken out of the jar
- Spending insights: weekly and monthly comparisons by category
- A small celebration when a week ends under the target

## License

[MIT](LICENSE)
