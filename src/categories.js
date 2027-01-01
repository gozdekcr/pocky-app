// Spending categories. Colors are CSS variables in index.css (light and dark mode),
// with the values from docs/rules/design-rules.md (Chart Colors).
// The label of each category is in the locale files under "categories.<key>".
export const CATEGORIES = [
  { key: 'food', color: 'var(--cat-food)' },
  { key: 'transport', color: 'var(--cat-transport)' },
  { key: 'shopping', color: 'var(--cat-shopping)' },
  { key: 'entertainment', color: 'var(--cat-entertainment)' },
  { key: 'bills', color: 'var(--cat-bills)' },
  { key: 'education', color: 'var(--cat-education)' },
  { key: 'other', color: 'var(--cat-other)' },
]

// Income sources. The label of each source is in the locale files under "incomeSources.<key>".
export const INCOME_SOURCES = ['salary', 'allowance', 'scholarship']
