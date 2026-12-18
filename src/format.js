import i18n from './i18n'
import { parseDate, toDateString } from './period.js'

// 1840.5 -> "1.840,50 TL" in Turkish, "1,840.50 TL" in English.
export function formatMoney(amount) {
  const locale = i18n.language === 'en' ? 'en-US' : 'tr-TR'
  const number = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
  return i18n.t('money', { amount: number })
}

// A period's first day -> "8–14 Ara" / "8–14 Dec", or "29 Ara – 4 Oca" across months (week).
export function formatPeriodRange(period, start) {
  // A month is shown by its name: "Aralık 2026" / "December 2026".
  if (period.id === 'month') return formatMonthYear(start.getFullYear(), start.getMonth())
  const end = period.getEnd(start)
  const locale = i18n.language === 'en' ? 'en-GB' : 'tr-TR'
  const dayAndMonth = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' })

  if (start.getMonth() === end.getMonth()) {
    return `${start.getDate()}–${dayAndMonth.format(end)}`
  }
  return `${dayAndMonth.format(start)} – ${dayAndMonth.format(end)}`
}

// "2026-12-15" -> "15 Ara 2026" / "15 Dec 2026".
export function formatDate(dateString) {
  const locale = i18n.language === 'en' ? 'en-GB' : 'tr-TR'
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(
    parseDate(dateString),
  )
}

// "2026-12-15" -> "15 Ara" / "15 Dec" (no year), e.g. for "Today, 15 Dec".
export function formatDayMonth(dateString) {
  const locale = i18n.language === 'en' ? 'en-GB' : 'tr-TR'
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(parseDate(dateString))
}

// True if the text is a real date written as "YYYY-MM-DD" (e.g. not "2026-02-30").
export function isValidDateString(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false
  return toDateString(parseDate(text)) === text
}

// Turns what the user typed into a number.
// Accepts "64", "64,5", "64.50". Returns null for anything else, or for 0.
export function parseAmount(text) {
  const cleaned = String(text).trim().replace(',', '.')
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(cleaned)) return null
  const amount = Number(cleaned)
  return amount > 0 ? amount : null
}

// Like parseAmount, but an empty box or "0" means 0 (e.g. "saved so far").
// Returns null only for text that isn't a number.
export function parseOptionalAmount(text) {
  const cleaned = String(text).trim()
  if (cleaned === '' || /^0+([.,]0{1,2})?$/.test(cleaned)) return 0
  return parseAmount(cleaned)
}

// A number written the way the user would type it: 64.5 -> "64,5" in Turkish, "64.5" in English.
export function amountToInput(amount) {
  return i18n.language === 'en' ? String(amount) : String(amount).replace('.', ',')
}

// Days from today to a "YYYY-MM-DD" date. 0 = today, negative = already passed.
export function daysUntil(dateString) {
  const oneDay = 24 * 60 * 60 * 1000
  // Math.round evens out the 1-hour shifts of daylight saving time.
  return Math.round((parseDate(dateString) - parseDate(todayString())) / oneDay)
}

// Today's date in local time as "YYYY-MM-DD".
export function todayString() {
  return toDateString(new Date())
}

// True if a "YYYY-MM-DD" date is in the current month.
export function isThisMonth(dateString) {
  return dateString.slice(0, 7) === todayString().slice(0, 7)
}

// Year 2026, month 11 (0 = January) -> "Aralık 2026" / "December 2026".
export function formatMonthYear(year, month) {
  const locale = i18n.language === 'en' ? 'en-GB' : 'tr-TR'
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(year, month, 1))
}

// Month 0 -> "Oca" / "Jan" (short month name, e.g. under a bar chart).
export function formatMonthShort(month) {
  const locale = i18n.language === 'en' ? 'en-GB' : 'tr-TR'
  return new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2026, month, 1))
}
