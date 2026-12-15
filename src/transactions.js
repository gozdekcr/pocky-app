import { CATEGORIES, INCOME_SOURCES } from './categories.js'

// Newest date first. Same day: the one added last comes first (ids start with the time).
export function sortNewestFirst(list) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)))
}

// The name shown for a transaction: the subscription name, the income source,
// or the expense category. Unknown values (old or broken data) get a general name.
export function getTransactionName(item, t) {
  if (item.subscriptionId) return item.name
  if (item.type === 'income') {
    return INCOME_SOURCES.includes(item.source) ? t(`incomeSources.${item.source}`) : t('transactionList.income')
  }
  const known = CATEGORIES.some((category) => category.key === item.category)
  return t(`categories.${known ? item.category : 'other'}`)
}

// The icon name (icons.jsx) for a transaction: its category or income source.
export function getTransactionIcon(item) {
  if (item.type === 'income') return INCOME_SOURCES.includes(item.source) ? item.source : 'other'
  return item.category
}
