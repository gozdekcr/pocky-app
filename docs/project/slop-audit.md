# Slop audit

I went through the app texts, the README, the design and the commits using the patterns from my T1 documents (Impeccable: Slop, Death by a thousand slops) and my own [writing rules](../rules/writing-rules.md) and [design rules](../rules/design-rules.md).

## 1. README: generic first sentence

**Pattern:** generic marketing claim that says nothing about the product.

| Before | After |
| --- | --- |
| "A personal finance app to plan budgets, track spending, and build smarter saving habits." | "For students who want to save money but lose track of where it goes: set a weekly spending target and see every week marked on a grid, like GitHub's contribution graph." |

The first version could describe any finance app. The new one says who it is for, the problem and the feature that is different.

## 2. A message that said the opposite of the screen

**Pattern:** text that doesn't match what the app shows.

| Before | After |
| --- | --- |
| Net money showed **−1.127,08 TL**, and the text under it said "Gelir ekleyince net tutarın burada görünür." (Your net amount will show here when you add income.) | "Bu ay henüz gelir eklemedin, o yüzden net tutar eksi görünüyor. Gelirini ekleyince doğru hesaplanır." |

The number was already there, so the old sentence made no sense. The new one explains why it is negative.

## 3. Jargon in the simulator

**Pattern:** a word the user doesn't use. My writing rules say to avoid financial jargon.

| Before | After |
| --- | --- |
| "Kalemler", "Kalem ekle", "En az bir kalem ve tutarını yaz." | "Neler alacaksın?", "+ Bir şey daha ekle", "En az bir şey ve fiyatını yaz." |

"Kalem" is an accounting word. Most students would read it as "pen".

## 4. Page could be scrolled sideways on phones

**Pattern:** something that looks fine on desktop but is broken on a phone.

| Before | After |
| --- | --- |
| The soft blue background shapes stuck out past the right edge, so the whole page moved sideways when scrolling on a phone. | The shapes are cut off at the edge of the page (`overflow-x: clip` in `index.css`), so the page stays still. |

## 5. AI reference design: made-up content

**Pattern:** made-up data, generic motivation, template details.

The home page design started from a reference image I described to ChatGPT ([`design/reference-home.png`](../design/reference-home.png)). I didn't copy these parts of it:

- "Selam, Gözde": the app never asks for a name, so this greeting would be fake.
- "Bütçeni korumaya devam edersen, hedeflerine çok daha rahat ulaşabilirsin! ♡": a generic motivational sentence.
- Two "Diğer" chips and no "Eğitim" chip: I used my real category list.
- A third, handwritten font: the rules allow at most 2 fonts.
- A daily bar chart: replaced with the weekly target grid, which is the unique feature.

## 6. Color palette with no decisions

**Pattern:** template design, no choices of my own.

| Before | After |
| --- | --- |
| `design-rules.md` listed 60+ hex colors with no roles. | A small palette where every color has a job (background, text, primary, borders, error), with light and dark versions. |

## Not fixed

- **Commit messages:** some commits were made on the GitHub website ("Update README.md") and there are merge commits without `docs:`. I can't change them now. From now on I edit only in VS Code and start every message with `feat:`, `fix:` or `docs:`.
