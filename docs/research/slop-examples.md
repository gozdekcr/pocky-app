# AI Slop Examples

## Real examples I found

### Example 1 - Identical stat cards (Finly)

- **Source:** Finly, a personal finance tracker I tested for the comparison
- **URL:** https://finly-personal-finance-tracker.vercel.app
- **Category:** Layout & Space
- **Pattern:** Four cards in a row with the same icon box, the same big number, the same "New · no prior data" label and the same small line chart.
- **Why it is problematic:** Income, expenses, net balance and savings rate all get the same weight, so nothing tells you where to look first. The "New · no prior data" label repeats four times and says nothing.
- **Screenshot:** ![Finly stat cards](../screenshots/slop/finly-identical-cards.png)
- **How I would do it:** Show the net balance once, big. Put income, expenses and savings rate under it as a short list with smaller numbers. Show "no prior data" only once, or not at all.

### Example 2 - Long dash in interface text (SmartBudget)

- **Source:** SmartBudget, the second app I tested for the comparison
- **URL:** https://smartbudget-frontend.onrender.com
- **Category:** Copy
- **Pattern:** "Recurring entries repeat automatically — log them once." A long dash joins two short sentences.
- **Why it is problematic:** The long dash is one of the most common signs of AI-written text. Here it also makes a simple hint harder to read.
- **Screenshot:** ![SmartBudget add income](../screenshots/comparison/smartbudget-add-income.png)
- **How I would write it:** "Recurring income is added automatically. You only enter it once."

### Example 3 - Buzzword README (FinTrack)

- **Source:** FinTrack, a finance tracker repo on GitHub
- **URL:** https://github.com/md-rounaq-ali/personal-finance-tracker
- **Category:** Copy
- **Pattern:** "Executive Summary", "enterprise-grade financial management platform", "bank-grade security", an emoji in every heading, and "Smart", "Intelligent" or "Predictive" in front of simple features.
- **Why it is problematic:** It sounds big but doesn't tell me what I can do with the app. A login redirect becomes an "Intelligent Login Fallback" and a progress bar becomes "Predictive Category Budgets". After a few lines I stop trusting the claims.
- **Screenshot:** ![FinTrack README](../screenshots/slop/fintrack-readme.png)
- **How I would write it:** "FinTrack is a personal finance tracker. You add income and expenses, see the balance of each account, and set a monthly budget for each category. You get a warning when you pass 80% of a budget."

### Example 4 - Generic motivational text (AI reference design)

- **Source:** The reference image ChatGPT drew for Pocky's home page
- **URL:** [design/reference-home.png](../design/reference-home.png)
- **Category:** Copy
- **Pattern:** "Bütçeni korumaya devam edersen, hedeflerine çok daha rahat ulaşabilirsin! ♡" and a greeting with a name the app never asked for ("Selam, Gözde").
- **Why it is problematic:** The sentence would fit any finance app and gives no information. The greeting shows data that doesn't exist.
- **How I wrote it in Pocky:** I left both out. The target history shows real numbers instead: "21–27 Ara: 120,00 TL / 200,00 TL".

### Example 5 - "The best" without proof (Zublo)

- **Source:** Zublo, a subscription tracker repo on GitHub
- **URL:** https://github.com/danielalves96/zublo
- **Category:** Copy
- **Pattern:** "The best open-source, self-hostable personal subscription tracker." A superlative with nothing to back it up.
- **Why it is problematic:** "The best" compared to what? The description spends its few words on a claim nobody can check instead of saying what the app does.
- **Screenshot:** ![Repo description](../screenshots/slop/best-subscription-tracker.png)
- **How I would write it:** "Self-hosted app to track your subscriptions and see what you pay each month."

## From "Death by a thousand slops" (curl)

- **Source:** Daniel Stenberg, lead developer of curl
- **URL:** https://daniel.haxx.se/blog/2025/07/14/death-by-a-thousand-slops/
- **Pattern:** Long, confident bug reports written with AI that describe problems that don't exist. They look serious, so the curl team has to spend time checking each one.

### Example 6 - AI-made security report (curl, HackerOne)

- **Source:** A security report sent to curl on HackerOne, made with Google Bard
- **URL:** https://hackerone.com/reports/2199174
- **Category:** Made-up facts
- **Pattern:** The reporter asked Bard about CVE-2023-38545 and pasted the answer as a "leak": an integer overflow in `curl_easy_setopt()`, with code and commit details. It ends with "Remove this information from the internet ASAP!!!!"
- **Why it is problematic:** None of it was true. The real CVE-2023-38545 is a heap buffer overflow in the SOCKS5 proxy handshake, and Bard made up the rest. The report sounds urgent and technical, so the curl team still had to check it before closing it as not applicable.
- **Screenshot:** ![curl HackerOne report made with Bard](../screenshots/slop/curl-bard-report.png)
- **How I would write it:** I wouldn't send it. Before reporting, I would check the claim against the official advisory (https://curl.se/docs/CVE-2023-38545.html). If it still looked real, I would write only what I tested myself, step by step, and say which tools I used.

### What I take from it

Writing confidently doesn't make something true. In Pocky's README and docs I only list features that work, and I mark ideas as "Future ideas", not as features.

## Patterns I learned (Impeccable)

### Flat Type Hierarchy

- **Source:** Impeccable - Slop
- **URL:** https://impeccable.style/slop/
- **Category:** Typography
- **Pattern:** Headings, subheadings, and body text have nearly identical visual sizes.
- **Why it is problematic:** Users cannot easily distinguish important information from supporting content. This makes the page harder to scan.
- **Screenshot:** ../screenshots/slop/flat-type-hierarchy.png
- **How Pocky will avoid it:** Use a clear typographic scale, distinct font weights, and consistent spacing to establish visual hierarchy.

### Identical Card Grids

- **Source:** Impeccable - Slop
- **URL:** https://impeccable.style/slop/
- **Category:** Layout & Space
- **Pattern:** Repeated cards use identical icons, headings, descriptions, and layouts.
- **Why it is problematic:** Every piece of information receives the same visual weight. This creates a repetitive interface and makes important content harder to distinguish.
- **Screenshot:** ../screenshots/slop/identical-card-grids.png
- **How Pocky will avoid it:** Use layouts based on content importance. Highlight the remaining budget, visualize savings progress, and display transactions in a list instead of placing everything inside identical cards.

### Generic Marketing Claims

- **Source:** Impeccable - Slop
- **URL:** https://impeccable.style/slop/
- **Category:** Copy
- **Pattern:** Generic marketing claims use exaggerated and vague phrases without explaining the actual product or its benefits.
- **Why it is problematic:** Users cannot understand what the product actually does or what value it provides.
- **Screenshot:** ../screenshots/slop/generic-marketing-claims.png
- **How Pocky will avoid it:** Use specific, honest, and actionable language. Describe actual features and measurable benefits instead of exaggerated marketing promises.
