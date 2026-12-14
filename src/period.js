// The target period. Everything that depends on "week" lives in this file.
//
// To add a monthly target later:
// 1. Write a MONTH object with the same fields as WEEK.
// 2. Point TARGET_PERIOD at it (or read the user's choice from Settings).
// 3. Add the "target.month" texts to the locale files.
//
// A period is identified by its first day as "YYYY-MM-DD" (the "period key").

// Date -> "YYYY-MM-DD" in local time.
export function toDateString(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// "YYYY-MM-DD" -> Date at local midnight.
export function parseDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function addDays(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

const WEEK = {
  id: 'week', // used for the storage key and the "target.week" texts
  gridCount: 52, // squares in the history grid
  gridColumns: 13, // 13 x 4 = 52

  // First day of the week that contains this date. Weeks start on Monday.
  getStart(date) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    // getDay(): Sunday = 0, Monday = 1 ... so this counts days since Monday.
    const daysSinceMonday = (start.getDay() + 6) % 7
    return addDays(start, -daysSinceMonday)
  },

  // Last day of the week that starts on `start`.
  getEnd(start) {
    return addDays(start, 6)
  },

  // Moves a week start forward (count > 0) or back (count < 0).
  shift(start, count) {
    return addDays(start, 7 * count)
  },
}

export const TARGET_PERIOD = WEEK

// --- Helpers below work for any period ---

export function getPeriodKey(date) {
  return toDateString(TARGET_PERIOD.getStart(date))
}

export function getCurrentPeriodStart() {
  return TARGET_PERIOD.getStart(new Date())
}

export function getCurrentPeriodKey() {
  return toDateString(getCurrentPeriodStart())
}

// Start dates of the last `gridCount` periods, oldest first, ending with the current one.
export function getLastPeriods() {
  const current = getCurrentPeriodStart()
  const periods = []
  for (let i = TARGET_PERIOD.gridCount - 1; i >= 0; i--) {
    periods.push(TARGET_PERIOD.shift(current, -i))
  }
  return periods
}

// Total one-time expenses in the period with this key.
export function getPeriodSpending(transactions, periodKey) {
  return transactions
    .filter((item) => item.type === 'expense' && getPeriodKey(parseDate(item.date)) === periodKey)
    .reduce((total, item) => total + item.amount, 0)
}
