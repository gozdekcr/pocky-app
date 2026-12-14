import i18n from './i18n'

// 1840.5 -> "1.840,50 TL" in Turkish, "1,840.50 TL" in English.
export function formatMoney(amount) {
  const locale = i18n.language === 'en' ? 'en-US' : 'tr-TR'
  const number = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
  return i18n.t('money', { amount: number })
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
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

// True if a "YYYY-MM-DD" date is in the current month.
export function isThisMonth(dateString) {
  return dateString.slice(0, 7) === todayString().slice(0, 7)
}
