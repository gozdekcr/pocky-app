# Pocky Design Rules

These rules define how Pocky looks.

## Style
- Simple, minimal, soft. Few elements per screen.
- Font: Shantell Sans (Google Fonts), weights 400, 500 and 700. Use only Shantell Sans and only these weights.
- Corner radius: 16px for cards and inputs. Buttons are fully rounded.
- Every color comes from the tables below. Do not add new hex colors without updating this document.

## UI Colors

| Role | Light | Dark |
|---|---|---|
| Page background | #F5F5DC | #3D2B1F |
| Card / surface | #FFFFFF | #483C32 |
| Main text | #3D2B1F | #F5F5DC |
| Secondary text | #4A646C | #D2B48C |
| Primary (buttons, active nav, links) | #4E2A84 | #E0B0FF |
| Text on primary buttons | #FFFFFF | #3D2B1F |
| Borders and dividers | #EFDECD | #654321 |
| Error and over-budget warnings | #8D021F | #FC6C85 |

Purple is Pocky's main color. Use it for actions and progress only, not for decoration.

## Target History Grid

| State | Light | Dark |
|---|---|---|
| Week under target | #9370DB | #E0B0FF |
| Week over target | #A9A9A9 | #A9A9A9 |
| No data | outline only, #EFDECD | outline only, #654321 |
| Current week (in progress) | dashed outline, #4E2A84 | dashed outline, #E0B0FF |

Color is never the only signal. The tooltip always shows the dates and amounts.

## Chart Colors
Used only in the pie chart. Each category always has the same color.

| Category | Color |
|---|---|
| Food | #9370DB |
| Transport | #317873 |
| Shopping | #FFC30B |
| Entertainment | #FC6C85 |
| Bills and subscriptions | #568203 |
| Education | #D2691E |
| Other | #A9A9A9 |

## Visual Hierarchy
1. Use distinct sizes and font weights for headings, subheadings, and body text.
2. Make important information easy to identify.
3. Net money and the weekly target are the most visible numbers on the home screen.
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
4. No decorative fonts or excessive text styling.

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