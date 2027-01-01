# Pocky Design Rules

These rules define how Pocky looks.

Visual reference: docs/design/reference-home.png (cream background, navy, soft blue and pink).

## Style
- Simple, minimal, soft. Few elements per screen.
- Fonts (two at most):
  - Fraunces (Google Fonts, weight 600): only page titles (h1) and the "Pocky" wordmark.
  - System font for everything else: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif.
- Corner radius: 20px for cards and inputs. Buttons are fully rounded.
- Cards: 2px soft blue edge (#C7D8E5 light, #2E4A66 dark).
- Background: three large soft blue blobs behind the page (top left, top right, bottom right).
- Every color comes from the tables below. Do not add new hex colors without updating this document.
- Light / dark mode: the moon / sun button in the header. The choice is saved; the first visit follows the device setting.

## UI Colors

| Role | Light | Dark | Contrast (light / dark) |
|---|---|---|---|
| Page background (cream) | #FBF3EC | #0F1E2E | |
| Card / surface | #FFFDFA | #172B40 | |
| Main text | #1B2733 | #FBF3EC | 13.8 / 13.1 on card |
| Secondary text | #4D6277 | #B5C6D6 | 6.2 / 8.3 on card |
| Primary navy (buttons, active nav, links, progress) | #183E64 | #C7D8E5 | 10.0 / 11.5 on page |
| Text on primary | #FFFFFF, bold | #0F1E2E, bold | 11.0 / 11.5 |
| Red button (main "add" action) | #84333A | #A8474F | |
| Text on red button | #FFFFFF, bold | #FFFFFF, bold | 8.4 / 5.7 |
| Dividers, card edges, progress track | #C7D8E5 | #2E4A66 | decoration |
| Edges of inputs, chips, secondary buttons | #6F89A2 | #5C7A96 | 3.6 / 3.2 on card |
| Error messages | #DB0007 | #FF8A80 | 5.2 / 6.3 on card |

Decoration only (backgrounds, sparkles, soft shapes; never text):

| Role | Light | Dark |
|---|---|---|
| Soft blue | #C7D8E5 | #2E4A66 |
| Pink accent | #F9D6CD | #6B4A47 |
| Sparkle | #183E64 | #F9D6CD |

Navy is Pocky's main color. Use it for actions and progress.
The red button color is only for buttons. Error messages use #DB0007 **with a warning icon**
in front, so an error never looks like a button.
Soft blue and pink are never used for text.

## Decorations
- Small four-point sparkles are allowed, used sparingly (one or two per screen), all in the same style.
- The header has one sparkle, next to the wordmark.

## Target History Grid

| State | Light | Dark |
|---|---|---|
| Week under target | #50C878 (green) | #50C878 (green) |
| Week over target | #B5ACA3 (warm gray) | #4A5560 |
| No data | outline only, #C7D8E5 | outline only, #2E4A66 |
| Current week (in progress) | dashed outline, #183E64 | dashed outline, #C7D8E5 |

Color is never the only signal. The tooltip always shows the dates and amounts.

## Chart Colors
Used in the donut chart and its list. Each category always has the same color.
The list next to the chart repeats every value as text, so color is never the only signal.

| Category | Light | Dark |
|---|---|---|
| Food | #183E64 | #C7D8E5 |
| Transport | #6F98BF | #6F98BF |
| Shopping | #84333A | #E07A82 |
| Entertainment | #E39A8C | #F2B8AC |
| Bills and subscriptions | #C9963E | #D9AE5F |
| Education | #7F9C83 | #A3C0A6 |
| Other | #B8B0A8 | #8F8780 |

## Other UI colors

| Role | Light | Dark |
|---|---|---|
| Navy cards (balance, quick add title band) | #183E64, white text | #183E64, white text |
| Sparkle on navy cards | #F9D6CD | #F9D6CD |
| Quick add button while locked ("Tutar gir") | #F9D6CD, text #1B2733 | #6B4A47, text #FBF3EC |
| Tab that is not chosen (Harcama / Gelir) | #EFE7E0 | #22394F |
| Background blobs | #C7D8E5 | #16304A |

## Savings jar drawing

| Part | Light | Dark |
|---|---|---|
| Glass | #E6EFF6 | #22394F |
| Shine on the glass | #FFFFFF | #4F6B85 |
| Glass outline, tag string | #6F89A2 | #9DB8CF |
| Lid / band on the lid | #183E64 / #3B648C | #C7D8E5 / #8FAAC2 |
| Ribbon | #84333A | #E07A82 |
| Tag | #FBF3EC | #FBF3EC |
| Coins (gold) / coin edge | #E2B65C / #B88A2E | #E2B65C / #8F6A22 |

## Jar colors
Each savings jar has one of these colors (src/jarColors.js). The color changes the lid, the band
on the lid, the water (the lid color at 70%) and the progress bar. Navy is the default.
The color chips in the form always show the name too, so color is never the only signal.

| Color | Lid / band (light) | Lid / band (dark) |
|---|---|---|
| Navy (Lacivert) | #183E64 / #3B648C | #C7D8E5 / #8FAAC2 |
| Blue (Mavi) | #6F98BF / #9DB8CF | #6F98BF / #9DB8CF |
| Rose (Gül) | #84333A / #A9545B, ribbon #183E64 | #E07A82 / #B85F67, ribbon #C7D8E5 |
| Peach (Şeftali) | #E39A8C / #EDB8AD | #F2B8AC / #E39A8C |
| Gold (Altın) | #C9963E / #D9AE5F | #D9AE5F / #C9963E |
| Sage (Adaçayı) | #7F9C83 / #A3C0A6 | #A3C0A6 / #7F9C83 |

## Visual Hierarchy
1. Use distinct sizes and font weights for headings, subheadings, and body text.
2. Make important information easy to identify.
3. Net money and the saved amount in the jar are the most visible numbers on the home screen.
4. Do not use the same font size for every text element.

## Layout and Spacing
1. Use whitespace to separate related and unrelated content.
2. Do not make every section look identical.
3. Choose layouts based on the type and importance of the information.
4. Do not use cards when a simple list or text section works better.

## Typography
1. Keep font sizes consistent across similar elements.
2. Use font weight to emphasize important information.
3. Make amounts easy to read and distinguish.
4. No decorative fonts besides Fraunces for page titles and the wordmark; no excessive text styling.

## Components
1. Use consistent styles for buttons, inputs, and other elements.
2. Primary actions look different from secondary actions.
3. Inputs have clear labels and helpful placeholders.
4. Interactive elements give visible feedback (hover, focus, pressed).
5. Every list and screen has an empty state, a loading state, and an error state.

## Financial Information
1. Show amounts in TL. Turkish format: 1.840,50 TL. English format: 1,840.50 TL.
2. Distinguish income, expenses, and savings visually.
3. Label every amount.
4. Make budget warnings easy to notice.
5. Do not show information the user does not need.

## Feedback and Notifications
1. Use clear and short messages.
2. When something fails, explain why.
3. Warnings are noticeable but not alarming.
4. Acknowledge progress with positive feedback.
5. Never shame users for spending.

## Responsive Design
1. Works on desktop and mobile.
2. No horizontal scrolling on small screens.
3. Buttons are easy to tap on mobile (at least 44px high).
4. Hierarchy stays clear on every screen size.

## Accessibility
1. Text has enough contrast with its background.
2. Font sizes are readable (body text at least 16px).
3. Interactive elements have clear labels.
4. Color is never the only way to communicate information.

## Design Review Checklist
Before considering a screen complete:

- [ ] Is the visual hierarchy clear?
- [ ] Is the layout right for the information?
- [ ] Are spacing and alignment consistent?
- [ ] Are all colors from this document?
- [ ] Does it look right in both light and dark mode?
- [ ] Are amounts easy to understand?
- [ ] Are interactive elements clear?
- [ ] Does it work on mobile?
- [ ] Is there anything on the screen that can be removed?