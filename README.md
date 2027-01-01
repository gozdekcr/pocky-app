# <img src="public/favicon.png" alt="" width="36" /> Pocky

A web app for students who want to save money but never quite manage to. Track your spending and set your own savings and spending goals.

**Live:** https://pocky-app.vercel.app · Turkish and English · free, no sign-up

![Pocky home page](docs/screenshots/before-after/after-home.png)

---

## Why?

We want to save money, but at the end of the month it is all gone and we can't tell where it went. Small expenses use it up without us noticing.

To help with this and show you how much you spend, Pocky lets you choose a weekly or monthly spending target. Your target history table is built from that target and fills with squares in different colors, depending on whether you stayed within it.

## What's inside

- **Weekly or monthly spending target:** choose in Settings whether you want a weekly or monthly target, then set the amount on the Goals page. Switching between weekly and monthly doesn't delete your previous target.
- **Target history grid:** one square per week (last 52 weeks) or per month (last 12 months), with a Weekly | Monthly switch on top. Green means you stayed under the target, gray means you went over, and the dashed square is the current week or month. Tap a square to see the dates and amounts.
- **Quick add:** add income or an expense quickly without leaving the home page.
- **Savings jars:** create jars for the things you are saving up to buy. Give each jar its own name and color, and choose one to show on the home page.

  ![Two savings jars on the Goals page](docs/screenshots/app/jars.png)

- **What if I buy it?:** enter an amount and see how many days spending it would delay your savings goal. It uses the goal of the jar shown on the home page.
- **Simulator:** create a plan, name it, and add the things you want to buy with their prices. You can make several plans and compare them to see which one makes more sense. Plans don't affect your real balance.

  ![Simulator with a plan card](docs/screenshots/app/simulator.png)

- **Transactions:** add income and expenses with a date, and delete them.
- **Subscriptions:** add them once (monthly or yearly). Tap one to change its price or end it.
- **Reports:** income, spending and what is left, by month or year, with a category breakdown.
- **Dark mode and two languages:** Turkish and English. Amounts are always in TL.
- **Anonymous feedback:** send a message from the envelope button. It doesn't ask for your name or email.
- Your data stays in your browser (localStorage). There is no account and nothing is sent to a server, except the feedback messages you choose to send. Clearing your browser data deletes it.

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
