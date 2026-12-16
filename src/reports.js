import { CATEGORIES } from './categories.js'

// Helpers for the Reports page.
// A report is for one month or one year. Its "key" is the start of a date string:
// "2026-12" for December 2026, "2026" for the whole year. Every date "YYYY-MM-DD" in that
// month or year starts with the key, so a simple startsWith() finds them.

// The transactions in the month or year with this key.
export function getTransactionsIn(transactions, key) {
  return transactions.filter((item) => item.date.startsWith(key))
}

// Adds up the amounts of one type ('income' or 'expense').
export function sumOfType(list, type) {
  return list.filter((item) => item.type === type).reduce((total, item) => total + item.amount, 0)
}

// Expenses of one year, month by month, split by category, for the stacked bar chart.
// Returns 12 entries (January first): { month: 0, total: 350, food: 200, transport: 150, ... }
// A category with no spending in a month is null, so the chart tooltip leaves it out.
export function getMonthlyExpenses(transactions, year) {
  const expenses = getTransactionsIn(transactions, String(year)).filter((item) => item.type === 'expense')

  const months = []
  for (let month = 0; month < 12; month++) {
    const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`
    const inMonth = getTransactionsIn(expenses, monthKey)
    const entry = { month, total: sumOfType(inMonth, 'expense') }

    for (const category of CATEGORIES) {
      // Unknown categories (old or broken data) count as "other", like in the transaction list.
      const isThis = (item) =>
        item.category === category.key ||
        (category.key === 'other' && !CATEGORIES.some((known) => known.key === item.category))
      const amount = inMonth.filter(isThis).reduce((total, item) => total + item.amount, 0)
      entry[category.key] = amount > 0 ? amount : null
    }
    months.push(entry)
  }
  return months
}
