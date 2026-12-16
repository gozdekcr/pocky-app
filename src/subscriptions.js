import { parseDate, toDateString } from './period.js'

// A subscription is added once and then charged every month or every year.
// It looks like:
// { id: '...', name: 'Spotify', amount: 59.99, period: 'monthly', startDate: '2026-10-31', endDate: null,
//   pastPeriods: [] }
// endDate is set when the user ends it ("YYYY-MM-DD"); after that day nothing is charged.
//
// pastPeriods keeps the old price when the user changes it. Example: Spotify was 100 TL,
// charged on the 12th. On 20 Dec the user makes it 200 TL. Then:
//   pastPeriods: [{ startDate: '2026-10-12', endDate: '2026-12-20', amount: 100, period: 'monthly' }]
//   amount: 200, startDate: '2027-01-12' (the next payment)
// The payments up to 20 Dec stay 100 TL; from 12 Jan on they are 200 TL.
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
// Old prices (pastPeriods) are charged first, each up to its own end date.
export function getSubscriptionCharges(subscriptions, today) {
  const charges = []
  for (const sub of subscriptions) {
    const parts = [
      ...(sub.pastPeriods ?? []).map((past, index) => ({ ...past, idPrefix: `${sub.id}-p${index}` })),
      { startDate: sub.startDate, endDate: sub.endDate, amount: sub.amount, period: sub.period, idPrefix: sub.id },
    ]

    for (const part of parts) {
      const lastDay = part.endDate && part.endDate < today ? part.endDate : today
      for (let n = 0; ; n++) {
        const date = chargeDate(part.startDate, part.period, n)
        // "YYYY-MM-DD" strings sort like dates, so a simple comparison works.
        if (date > lastDay) break
        charges.push({
          id: `${part.idPrefix}-${n}`,
          type: 'expense',
          amount: part.amount,
          category: 'bills',
          date,
          subscriptionId: sub.id,
          name: sub.name,
        })
      }
    }
  }
  return charges
}

// The subscription after the user edits it. changes = { name, amount, period, nextDate },
// where nextDate is the next payment (always after today, the form checks it).
// A new price, period or payment day counts from nextDate on; payments up to today keep
// the old values (they move to pastPeriods). A new name is used everywhere.
export function applySubscriptionEdit(sub, changes, today) {
  const { name, amount, period, nextDate } = changes
  const paymentChanged =
    amount !== sub.amount || period !== sub.period || nextDate !== getNextChargeDate(sub, today)

  if (!paymentChanged) return { ...sub, name }

  // Nothing charged yet with the current values (it starts after today, e.g. after an
  // earlier edit): just replace them, there is no old price to keep.
  if (sub.startDate > today) return { ...sub, name, amount, period, startDate: nextDate }

  const past = { startDate: sub.startDate, endDate: today, amount: sub.amount, period: sub.period }
  return {
    ...sub,
    name,
    amount,
    period,
    startDate: nextDate,
    pastPeriods: [...(sub.pastPeriods ?? []), past],
  }
}

// The next charge after today, or null if the subscription has ended.
export function getNextChargeDate(sub, today) {
  if (sub.endDate) return null
  for (let n = 0; ; n++) {
    const date = chargeDate(sub.startDate, sub.period, n)
    if (date > today) return date
  }
}
