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

// Savings goal: only one at a time. Looks like:
// { name: 'New laptop', targetAmount: 5000, savedAmount: 1200, targetDate: '2027-06-01', note: '...' }
const SAVINGS_GOAL_KEY = 'pocky-savings-goal'

function isValidSavingsGoal(goal) {
  return (
    goal !== null &&
    typeof goal === 'object' &&
    typeof goal.name === 'string' &&
    typeof goal.targetAmount === 'number' &&
    goal.targetAmount > 0 &&
    typeof goal.savedAmount === 'number' &&
    goal.savedAmount >= 0 &&
    typeof goal.targetDate === 'string'
  )
}

// Returns the saved goal, or null if there is none (or it is broken).
export function loadSavingsGoal() {
  const goal = readJson(SAVINGS_GOAL_KEY)
  if (!isValidSavingsGoal(goal)) return null
  return { ...goal, note: typeof goal.note === 'string' ? goal.note : '' }
}

// goal = null removes it. Returns false if saving failed.
export function saveSavingsGoal(goal) {
  if (goal !== null) return writeJson(SAVINGS_GOAL_KEY, goal)
  try {
    localStorage.removeItem(SAVINGS_GOAL_KEY)
    return true
  } catch {
    return false
  }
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

// Subscriptions: see subscriptions.js for what one looks like.
const SUBSCRIPTIONS_KEY = 'pocky-subscriptions'

function isValidSubscription(sub) {
  return (
    sub !== null &&
    typeof sub === 'object' &&
    typeof sub.id === 'string' &&
    typeof sub.name === 'string' &&
    typeof sub.amount === 'number' &&
    sub.amount > 0 &&
    (sub.period === 'monthly' || sub.period === 'yearly') &&
    typeof sub.startDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(sub.startDate)
  )
}

// One old price of a subscription (see pastPeriods in subscriptions.js).
function isValidPastPeriod(past) {
  return (
    past !== null &&
    typeof past === 'object' &&
    typeof past.amount === 'number' &&
    past.amount > 0 &&
    (past.period === 'monthly' || past.period === 'yearly') &&
    /^\d{4}-\d{2}-\d{2}$/.test(past.startDate) &&
    /^\d{4}-\d{2}-\d{2}$/.test(past.endDate)
  )
}

export function loadSubscriptions() {
  const data = readJson(SUBSCRIPTIONS_KEY)
  if (!Array.isArray(data)) return []
  // Skip broken entries instead of crashing; a missing end date means "still running".
  // Subscriptions saved before editing existed have no pastPeriods: they get an empty list.
  return data.filter(isValidSubscription).map((sub) => ({
    ...sub,
    endDate: typeof sub.endDate === 'string' ? sub.endDate : null,
    pastPeriods: Array.isArray(sub.pastPeriods) ? sub.pastPeriods.filter(isValidPastPeriod) : [],
  }))
}

export function saveSubscriptions(list) {
  return writeJson(SUBSCRIPTIONS_KEY, list)
}

// Simulator plans: see plans.js for what one looks like. Only saved here; they never
// change transactions, the balance or the goal.
const PLANS_KEY = 'pocky-plans'

function isValidPlanItem(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.amount === 'number' &&
    Number.isFinite(item.amount) &&
    item.amount > 0
  )
}

function isValidPlan(plan) {
  return (
    plan !== null &&
    typeof plan === 'object' &&
    typeof plan.id === 'string' &&
    typeof plan.name === 'string' &&
    Array.isArray(plan.items)
  )
}

export function loadPlans() {
  const data = readJson(PLANS_KEY)
  if (!Array.isArray(data)) return []
  // Skip broken plans and broken items instead of crashing.
  return data.filter(isValidPlan).map((plan) => ({ ...plan, items: plan.items.filter(isValidPlanItem) }))
}

export function savePlans(list) {
  return writeJson(PLANS_KEY, list)
}

// The "how to use Pocky" tour (Onboarding.jsx): shown once, on the first visit with no data.
// Kept on reset (see KEEP_ON_RESET): the user already knows the app.
const ONBOARDING_KEY = 'pocky-onboarding-seen'

export function loadOnboardingSeen() {
  return readJson(ONBOARDING_KEY) === true
}

export function saveOnboardingSeen() {
  return writeJson(ONBOARDING_KEY, true)
}

// ---------- All data at once (Settings: download / reset) ----------
// Every Pocky value in localStorage starts with "pocky-".
const PREFIX = 'pocky-'
// Kept when resetting: these are choices, not data (and the tour was already seen).
const KEEP_ON_RESET = ['pocky-theme', 'pocky-language', 'pocky-onboarding-seen']

function getPockyKeys() {
  try {
    return Object.keys(localStorage).filter((key) => key.startsWith(PREFIX))
  } catch {
    return []
  }
}

// Everything Pocky saved on this device, for the download file:
// { app: 'pocky', exportedAt: '2026-12-17T10:00:00.000Z', data: { 'pocky-transactions': [...], ... } }
export function exportAllData() {
  const data = {}
  for (const key of getPockyKeys()) {
    const value = readJson(key)
    // theme and language are saved as plain text, not JSON
    data[key] = value ?? localStorage.getItem(key)
  }
  return { app: 'pocky', exportedAt: new Date().toISOString(), data }
}

// Deletes all data (transactions, subscriptions, targets, goal, plans).
// Theme and language stay. Returns false if it couldn't be done.
export function resetAllData() {
  try {
    for (const key of getPockyKeys()) {
      if (!KEEP_ON_RESET.includes(key)) localStorage.removeItem(key)
    }
    return true
  } catch {
    return false
  }
}
