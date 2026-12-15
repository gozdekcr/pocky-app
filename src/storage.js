// Reads and writes Pocky's data in localStorage.
const TRANSACTIONS_KEY = 'pocky-transactions'

// Returns the saved value, or null if there is none or it can't be read.
function readJson(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// Returns true if saving worked, false if it failed (e.g. storage full or blocked).
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

// A unique id for a new transaction, e.g. "1765800000000-k3j9x".
export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// A transaction looks like:
// expense: { id: '...', type: 'expense', amount: 64.5, category: 'food', date: '2026-12-15' }
// income:  { id: '...', type: 'income', amount: 2500, source: 'salary', date: '2026-12-01' }
function isValidTransaction(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.amount === 'number' &&
    Number.isFinite(item.amount) &&
    typeof item.date === 'string'
  )
}

export function loadTransactions() {
  const data = readJson(TRANSACTIONS_KEY)
  // Skip broken entries instead of crashing.
  return Array.isArray(data) ? data.filter(isValidTransaction) : []
}

export function saveTransactions(list) {
  return writeJson(TRANSACTIONS_KEY, list)
}

// Targets: the first day of each period -> the target for that period in TL.
// Example for weeks: { "2026-12-14": 100 }. A period that isn't listed has no target.
// Each period type (week, month...) is saved under its own key, so they never mix.
function targetsKey(periodId) {
  return `pocky-targets-${periodId}`
}

export function loadTargets(periodId) {
  const data = readJson(targetsKey(periodId))
  if (data === null || typeof data !== 'object' || Array.isArray(data)) return {}

  const targets = {}
  for (const [periodKey, amount] of Object.entries(data)) {
    if (typeof amount === 'number' && amount > 0) targets[periodKey] = amount
  }
  return targets
}

export function saveTargets(periodId, targets) {
  return writeJson(targetsKey(periodId), targets)
}
