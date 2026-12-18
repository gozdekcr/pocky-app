// Target periods: a week or a month. Everything that depends on "week" or "month" lives here.
// The user picks one in Settings (App.jsx keeps the choice); the helpers below take the period.
//
// To add another period: write an object with the same fields as WEEK, add it to PERIODS,
// and add its "target.<id>" texts to the locale files.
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

const MONTH = {
  id: 'month',
  gridCount: 12, // the last 12 months: one year, like the 52 weeks
  gridColumns: 12, // one row, so the squares are as big as the week squares

  // The 1st of the month that contains this date.
  getStart(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1)
  },

  // Last day of the month that starts on `start` (day 0 of the next month).
  getEnd(start) {
    return new Date(start.getFullYear(), start.getMonth() + 1, 0)
  },

  // Moves a month start forward (count > 0) or back (count < 0).
  shift(start, count) {
    return new Date(start.getFullYear(), start.getMonth() + count, 1)
  },
}

// The periods the user can choose in Settings. Week is the default.
export const PERIODS = { week: WEEK, month: MONTH }
export const DEFAULT_PERIOD_ID = 'week'

// --- Helpers below work for any period ---

export function getPeriodKey(period, date) {
  return toDateString(period.getStart(date))
}

export function getCurrentPeriodStart(period) {
  return period.getStart(new Date())
}

export function getCurrentPeriodKey(period) {
  return toDateString(getCurrentPeriodStart(period))
}

// Start dates of the last `gridCount` periods, oldest first, ending with the current one.
export function getLastPeriods(period) {
  const current = getCurrentPeriodStart(period)
  const periods = []
  for (let i = period.gridCount - 1; i >= 0; i--) {
    periods.push(period.shift(current, -i))
  }
  return periods
}

// Total expenses (subscription charges included) in the period with this key.
export function getPeriodSpending(period, transactions, periodKey) {
  return transactions
    .filter((item) => item.type === 'expense' && getPeriodKey(period, parseDate(item.date)) === periodKey)
    .reduce((total, item) => total + item.amount, 0)
}
