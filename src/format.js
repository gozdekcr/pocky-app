import i18n from './i18n'
import { TARGET_PERIOD, toDateString } from './period.js'

// 1840.5 -> "1.840,50 TL" in Turkish, "1,840.50 TL" in English.
export function formatMoney(amount) {
  const locale = i18n.language === 'en' ? 'en-US' : 'tr-TR'
  const number = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
  return i18n.t('money', { amount: number })
}

// A period's first day -> "8–14 Ara" / "8–14 Dec", or "29 Ara – 4 Oca" across months.
export function formatPeriodRange(start) {
  const end = TARGET_PERIOD.getEnd(start)
  const locale = i18n.language === 'en' ? 'en-GB' : 'tr-TR'
  const dayAndMonth = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' })

  if (start.getMonth() === end.getMonth()) {
    return `${start.getDate()}–${dayAndMonth.format(end)}`
  }
  return `${dayAndMonth.format(start)} – ${dayAndMonth.format(end)}`
}

// Turns what the user typed into a number.
// Accepts "64", "64,5", "64.50". Returns null for anything else, or for 0.
export function parseAmount(text) {
  const cleaned = String(text).trim().replace(',', '.')
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(cleaned)) return null
  const amount = Number(cleaned)
  return amount > 0 ? amount : null
}

// Today's date in local time as "YYYY-MM-DD".
export function todayString() {
  return toDateString(new Date())
}

// True if a "YYYY-MM-DD" date is in the current month.
export function isThisMonth(dateString) {
  return dateString.slice(0, 7) === todayString().slice(0, 7)
}
