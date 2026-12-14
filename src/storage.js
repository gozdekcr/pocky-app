// Reads and writes the transaction list in localStorage.
const STORAGE_KEY = 'pocky-transactions'

// A transaction looks like:
// { id: '...', type: 'expense' | 'income', amount: 64.5, category: 'food', date: '2026-12-15' }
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
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data = raw ? JSON.parse(raw) : []
    // Skip broken entries instead of crashing.
    return Array.isArray(data) ? data.filter(isValidTransaction) : []
  } catch {
    // Unreadable data or blocked localStorage: start with an empty list.
    return []
  }
}

// Returns true if saving worked, false if it failed.
export function saveTransactions(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
    return true
  } catch {
    return false
  }
}
