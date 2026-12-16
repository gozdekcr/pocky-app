import { getTransactionsIn, sumOfType } from './reports.js'

// Simulator: spending plans. A plan is only a "what if": it is saved on its own and never
// changes transactions, the balance or the savings goal. It looks like:
// { id: '...', name: 'New year', items: [{ id: '...', name: 'Gifts', amount: 400 }] }

// How much the plan costs: all its items added up.
export function getPlanTotal(plan) {
  return plan.items.reduce((total, item) => total + item.amount, 0)
}

// Net money this month, the same number as "Net this month" on Home:
// income − expenses (subscription charges are in `transactions` as expenses).
export function getNetThisMonth(transactions, today) {
  const thisMonth = getTransactionsIn(transactions, today.slice(0, 7))
  return sumOfType(thisMonth, 'income') - sumOfType(thisMonth, 'expense')
}
