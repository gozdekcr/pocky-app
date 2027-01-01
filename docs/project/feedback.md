# Feedback

Comments from the group and anonymous messages from the feedback form, and what I did with each one.

## What people liked

- Adding an expense is fast and clear, and it works without leaving the home page.
- The savings jar idea is cute.
- The app looks tidy; the empty-screen texts are well thought out.
- The simulator doesn't change the real balance.
- "Useful in daily life, I would keep using it." (anonymous message)

## What I changed

| # | Feedback | Decision | Commit |
| --- | --- | --- | --- |
| 1 | "On the computer the page scrolls sideways into an empty area. The round shapes in the background may be sticking out." | **Done.** The background shapes are now cut off at the page edge, so the page can't be scrolled sideways. | `74e5c6c` fix: screen shifting problem |
| 2 | "I added a 250 TL expense. The top says −250, but under it it still says 'Gelir ekleyince net tutarın burada görünür'. That text should change." | **Done.** When there is no income this month, the text now explains why the net amount is negative. | `dea4092` fix: change income sentence in Home page |
| 3 | "There could be a diagram that shows how the app works." | **Done.** A short "How to use Pocky" tour opens on the first visit and can be opened again from Settings. | `6d334d4` feat: add how to use section |
| 4 | "On the phone the cards don't reach the right side; there is empty space on the right." | **Done.** Same cause as #1: the background shapes made the page wider than the phone screen. Fixed together with #1. | `74e5c6c` fix: screen shifting problem |
| 5 | "Since we plan income and expenses monthly, I'd like the spending target to be monthly instead of weekly." | **Done.** Settings now has a Weekly / Monthly choice for the spending target. Weekly and monthly targets are saved separately, so switching never deletes either one. The target history has a "Weekly \| Monthly" switch: 52 weeks or 12 months. I didn't mix them in one grid, because a week square and a month square would look the same but mean different things. | `96f5a24` feat: add monthly spending target, `e1d98a0` feat: change target history weekly to monthly |
| 6 | "There could be more than one savings jar, because there are several things I want to buy." | **Done.** You can now have more than one savings jar, each with its own color. | `d32f22a` feat: add multiple saving jars and colors |

## People outside the group

I sent the app to three people outside the group without explaining it. Only one of them tried it in time.

| Person | What they said | Decision |
| --- | --- | --- |
| 1 | Liked the app overall. Suggested a reward when the weekly target is met, for example fireworks on the screen. | **Not now.** I want to add it later as a small celebration when a week ends under the target. It is in the future ideas list in the README. |
