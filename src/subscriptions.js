import { parseDate, toDateString } from './period.js'

// A subscription is added once and then charged every month or every year.
// It looks like:
// { id: '...', name: 'Spotify', amount: 59.99, period: 'monthly', startDate: '2026-10-31', endDate: null }
// endDate is set when the user ends it ("YYYY-MM-DD"); after that day nothing is charged.
//
// The charges are NOT saved. They are worked out from the subscriptions every time,
// so a charge can never be added twice.

export const SUBSCRIPTION_PERIODS = ['monthly', 'yearly']

// The date of charge number n (0 = the start date).
// If the start day doesn't exist in that month (31st, or 29 February), the charge is on
// the last day of the month instead: a subscription started on 31 Jan is charged on 28 Feb.
function chargeDate(startDate, period, n) {
  const start = parseDate(startDate)
  const monthsLater = period === 'yearly' ? n * 12 : n
  const year = start.getFullYear()
  const month = start.getMonth() + monthsLater
  // Day 0 of the next month = the last day of this month.
  const lastDay = new Date(year, month + 1, 0).getDate()
  return toDateString(new Date(year, month, Math.min(start.getDate(), lastDay)))
}

// Every charge from the start date up to today (and up to the end date, if it was ended),
// as expenses in the "Bills and subscriptions" category. They look like normal expenses,
// plus subscriptionId and name, so the transaction list can show them differently.
export function getSubscriptionCharges(subscriptions, today) {
  const charges = []
  for (const sub of subscriptions) {
    const lastDay = sub.endDate && sub.endDate < today ? sub.endDate : today
    for (let n = 0; ; n++) {
      const date = chargeDate(sub.startDate, sub.period, n)
      // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
      if (date > lastDay) break
      charges.push({
        id: `${sub.id}-${n}`,
        type: 'expense',
        amount: sub.amount,
        category: 'bills',
        date,
        subscriptionId: sub.id,
        name: sub.name,
      })
    }
  }
  return charges
}

// The next charge after today, or null if the subscription has ended.
export function getNextChargeDate(sub, today) {
  if (sub.endDate) return null
  for (let n = 0; ; n++) {
    const date = chargeDate(sub.startDate, sub.period, n)
    if (date > today) return date
  }
}
