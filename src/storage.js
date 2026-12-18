import { DEFAULT_JAR_COLOR, JAR_COLORS } from './jarColors.js'

// Reads and writes Pocky's data in localStorage.
const TRANSACTIONS_KEY = 'pocky-transactions'

// ---------- Storage problems (StorageBanner.jsx shows them on every page) ----------
// blocked:    this browser doesn't let Pocky save (e.g. some private windows, site data turned off)
// full:       the browser's storage is full
// unreadable: some saved data was broken; only the readable part is shown
let problems = { blocked: false, full: false, unreadable: false }
const listeners = new Set()

function setProblem(name, value) {
  if (problems[name] === value) return
  problems = { ...problems, [name]: value }
  listeners.forEach((listener) => listener())
}

// For React's useSyncExternalStore: the banner updates when a problem starts or ends.
export function subscribeStorageProblems(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getStorageProblems() {
  return problems
}

export function dismissUnreadable() {
  setProblem('unreadable', false)
}

function isFullError(error) {
  return error?.name === 'QuotaExceededError' || error?.name === 'NS_ERROR_DOM_QUOTA_REACHED'
}

// Checked once when the app starts: can we save at all?
try {
  localStorage.setItem('__pocky-test', '1')
  localStorage.removeItem('__pocky-test')
} catch (error) {
  setProblem(isFullError(error) ? 'full' : 'blocked', true)
}

// Returns the saved value, or null if there is none or it can't be read. Never reports a problem
// (also used for small choices like the tour, and for the download file).
function readJson(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// Same as readJson, for the user's data: if a value is there but broken, the banner says so.
function readData(key) {
  let raw
  try {
    raw = localStorage.getItem(key)
  } catch {
    return null // blocked: the banner already says so
  }
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    setProblem('unreadable', true)
    return null
  }
}

// Keeps the valid entries of a saved list. If some were broken, the banner says so.
// Broken entries stay in localStorage until the list is saved again.
function keepValid(data, isValid) {
  if (data === null) return []
  if (!Array.isArray(data)) {
    setProblem('unreadable', true)
    return []
  }
  const valid = data.filter(isValid)
  if (valid.length < data.length) setProblem('unreadable', true)
  return valid
}

// Returns true if saving worked, false if it failed (storage full or blocked; the banner says which).
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    setProblem('full', false)
    return true
  } catch (error) {
    setProblem(isFullError(error) ? 'full' : 'blocked', true)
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
// "YYYY-MM-DD" (a broken date would crash the pages that show it)
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function isValidTransaction(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.amount === 'number' &&
    Number.isFinite(item.amount) &&
    typeof item.date === 'string' &&
    DATE_PATTERN.test(item.date)
  )
}

export function loadTransactions() {
  // Skip broken entries instead of crashing.
  return keepValid(readData(TRANSACTIONS_KEY), isValidTransaction)
}

export function saveTransactions(list) {
  return writeJson(TRANSACTIONS_KEY, list)
}

// Savings goals ("jars"): a list, at most MAX_JARS (jarColors.js). One looks like:
// { id: '...', name: 'New laptop', targetAmount: 5000, savedAmount: 1200, targetDate: '2027-06-01',
//   note: '...', color: 'navy' }
// Home shows one of them: the one in HOME_GOAL_KEY, or the first one if that is missing.
const SAVINGS_GOALS_KEY = 'pocky-savings-goals'
const HOME_GOAL_KEY = 'pocky-home-goal'
// Before there could be many jars, the one goal was saved here (no id, no color).
const OLD_SAVINGS_GOAL_KEY = 'pocky-savings-goal'

function isValidSavingsGoal(goal) {
  return (
    goal !== null &&
    typeof goal === 'object' &&
    typeof goal.name === 'string' &&
    typeof goal.targetAmount === 'number' &&
    goal.targetAmount > 0 &&
    typeof goal.savedAmount === 'number' &&
    goal.savedAmount >= 0 &&
    typeof goal.targetDate === 'string' &&
    DATE_PATTERN.test(goal.targetDate)
  )
}

function isValidListGoal(goal) {
  return isValidSavingsGoal(goal) && typeof goal.id === 'string'
}

// Fills in what may be missing: an empty note, the default color.
function normalizeGoal(goal) {
  return {
    ...goal,
    note: typeof goal.note === 'string' ? goal.note : '',
    color: JAR_COLORS.includes(goal.color) ? goal.color : DEFAULT_JAR_COLOR,
  }
}

// An old single goal becomes the first jar (navy).
function goalFromOldGoal(goal) {
  return normalizeGoal({ ...goal, id: createId(), color: DEFAULT_JAR_COLOR })
}

export function loadSavingsGoals() {
  const data = readData(SAVINGS_GOALS_KEY)
  if (data !== null) return keepValid(data, isValidListGoal).map(normalizeGoal)

  // No list yet: move the old single goal into the list, once.
  const old = readData(OLD_SAVINGS_GOAL_KEY)
  if (old === null) return []
  if (!isValidSavingsGoal(old)) {
    setProblem('unreadable', true)
    return []
  }
  const goals = [goalFromOldGoal(old)]
  if (writeJson(SAVINGS_GOALS_KEY, goals)) {
    try {
      localStorage.removeItem(OLD_SAVINGS_GOAL_KEY)
    } catch {
      // Not removed: the list is used from now on anyway.
    }
  }
  return goals
}

export function saveSavingsGoals(list) {
  return writeJson(SAVINGS_GOALS_KEY, list)
}

// The id of the jar shown on Home, or null.
export function loadHomeGoalId() {
  const id = readJson(HOME_GOAL_KEY)
  return typeof id === 'string' ? id : null
}

export function saveHomeGoalId(id) {
  return writeJson(HOME_GOAL_KEY, id)
}

// Targets: the first day of each period -> the target for that period in TL.
// Example for weeks: { "2026-12-14": 100 }. A period that isn't listed has no target.
// Each period type (week, month...) is saved under its own key, so they never mix.
function targetsKey(periodId) {
  return `pocky-targets-${periodId}`
}

// Keeps only the targets that are a positive number (also used when loading a backup file).
function cleanTargets(data) {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) return {}

  const targets = {}
  for (const [periodKey, amount] of Object.entries(data)) {
    if (typeof amount === 'number' && amount > 0) targets[periodKey] = amount
  }
  return targets
}

export function loadTargets(periodId) {
  const data = readData(targetsKey(periodId))
  const targets = cleanTargets(data)
  if (data !== null && (typeof data !== 'object' || Object.keys(targets).length < Object.keys(data).length)) {
    setProblem('unreadable', true)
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
  // Skip broken entries instead of crashing; a missing end date means "still running".
  // Subscriptions saved before editing existed have no pastPeriods: they get an empty list.
  return keepValid(readData(SUBSCRIPTIONS_KEY), isValidSubscription).map((sub) => ({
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
  // Skip broken plans and broken items instead of crashing.
  return keepValid(readData(PLANS_KEY), isValidPlan).map((plan) => ({
    ...plan,
    items: keepValid(plan.items, isValidPlanItem),
  }))
}

export function savePlans(list) {
  return writeJson(PLANS_KEY, list)
}

// Target period chosen in Settings: 'week' or 'month' (period.js). A choice, like the theme:
// kept on reset, not taken from a backup file.
const TARGET_PERIOD_KEY = 'pocky-target-period'

export function loadTargetPeriodId() {
  const id = readJson(TARGET_PERIOD_KEY)
  return id === 'week' || id === 'month' ? id : 'week'
}

export function saveTargetPeriodId(id) {
  return writeJson(TARGET_PERIOD_KEY, id)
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
const KEEP_ON_RESET = ['pocky-theme', 'pocky-language', 'pocky-onboarding-seen', 'pocky-target-period']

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

// ---------- Loading a backup file (Settings: "Load my data") ----------
// The file is the one exportAllData() makes. Only data is taken from it, cleaned with the same
// checks as above (broken entries are skipped). Theme and language stay as they are on this device.
// Returns null if the text isn't a Pocky backup, otherwise:
// { transactions: [...], subscriptions: [...], plans: [...], savingsGoals: [...], homeGoalId,
//   targets: { 'pocky-targets-week': {...} } }
export function readBackup(text) {
  let file
  try {
    file = JSON.parse(text)
  } catch {
    return null
  }
  const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
  if (!isObject(file) || file.app !== 'pocky' || !isObject(file.data)) return null

  const data = file.data
  const list = (key) => (Array.isArray(data[key]) ? data[key] : [])
  const targets = {}
  for (const key of Object.keys(data)) {
    if (key.startsWith('pocky-targets-')) targets[key] = cleanTargets(data[key])
  }

  return {
    transactions: list(TRANSACTIONS_KEY).filter(isValidTransaction),
    subscriptions: list(SUBSCRIPTIONS_KEY).filter(isValidSubscription),
    plans: list(PLANS_KEY)
      .filter(isValidPlan)
      .map((plan) => ({ ...plan, items: plan.items.filter(isValidPlanItem) })),
    // Files made before there could be many jars have one goal under the old key.
    savingsGoals: Array.isArray(data[SAVINGS_GOALS_KEY])
      ? data[SAVINGS_GOALS_KEY].filter(isValidListGoal).map(normalizeGoal)
      : isValidSavingsGoal(data[OLD_SAVINGS_GOAL_KEY])
        ? [goalFromOldGoal(data[OLD_SAVINGS_GOAL_KEY])]
        : [],
    homeGoalId: typeof data[HOME_GOAL_KEY] === 'string' ? data[HOME_GOAL_KEY] : null,
    targets,
  }
}

// True if this device already has data (then loading a file replaces it).
export function hasSavedData() {
  return getPockyKeys().some((key) => !KEEP_ON_RESET.includes(key))
}

// Replaces all data on this device with the backup from readBackup().
// The tour is marked as seen: the user already knows Pocky. Returns false if it couldn't be saved.
export function loadBackup(backup) {
  if (!resetAllData()) return false
  const results = [
    writeJson(TRANSACTIONS_KEY, backup.transactions),
    writeJson(SUBSCRIPTIONS_KEY, backup.subscriptions),
    writeJson(PLANS_KEY, backup.plans),
    writeJson(SAVINGS_GOALS_KEY, backup.savingsGoals),
    backup.homeGoalId ? writeJson(HOME_GOAL_KEY, backup.homeGoalId) : true,
    ...Object.entries(backup.targets).map(([key, targets]) => writeJson(key, targets)),
    saveOnboardingSeen(),
  ]
  return results.every(Boolean)
}
