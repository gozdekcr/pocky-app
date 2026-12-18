import { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Header from './components/Header.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import StorageBanner from './components/StorageBanner.jsx'
import Onboarding from './components/Onboarding.jsx'
import Home from './pages/Home.jsx'
import Transactions from './pages/Transactions.jsx'
import Goals from './pages/Goals.jsx'
import Reports from './pages/Reports.jsx'
import Simulator from './pages/Simulator.jsx'
import Settings from './pages/Settings.jsx'
import { todayString } from './format.js'
import { PERIODS } from './period.js'
import { getTheme, setTheme } from './theme.js'
import { getSubscriptionCharges } from './subscriptions.js'
import {
  loadOnboardingSeen,
  loadPlans,
  loadHomeGoalId,
  loadSavingsGoals,
  loadSubscriptions,
  loadTargetPeriodId,
  loadTargets,
  loadTransactions,
  savePlans,
  saveHomeGoalId,
  saveSavingsGoals,
  saveSubscriptions,
  saveTargetPeriodId,
  saveTargets,
  saveOnboardingSeen,
  saveTransactions,
} from './storage.js'

function App() {
  // Used to give the error screen a fresh start on every page change.
  const location = useLocation()
  // All data lives here, so every page sees the same values.
  const [transactions, setTransactions] = useState(loadTransactions)
  // Targets of each period, saved apart: switching week <-> month in Settings never deletes any.
  const [targetsByPeriod, setTargetsByPeriod] = useState(() => ({
    week: loadTargets('week'),
    month: loadTargets('month'),
  }))
  // Weekly or monthly target, chosen in Settings. The pages show only this one.
  const [targetPeriodId, setTargetPeriodId] = useState(loadTargetPeriodId)
  const targetPeriod = PERIODS[targetPeriodId]
  const targets = targetsByPeriod[targetPeriodId]
  // Savings jars (one or more goals). Home shows one: the chosen one, or the first one when
  // nothing is chosen or the chosen one was deleted.
  const [savingsGoals, setSavingsGoals] = useState(loadSavingsGoals)
  const [homeGoalId, setHomeGoalId] = useState(loadHomeGoalId)
  const homeGoal = savingsGoals.find((goal) => goal.id === homeGoalId) ?? savingsGoals[0] ?? null
  const [subscriptions, setSubscriptions] = useState(loadSubscriptions)
  // Simulator plans: only "what if" lists, they never change the real numbers.
  const [plans, setPlans] = useState(loadPlans)
  // Light or dark. index.html already chose it before the page was drawn; we keep a copy
  // here so the header button and the Settings page always show the same choice.
  const [theme, setThemeState] = useState(getTheme)
  // "How to use Pocky" tour: opens by itself on the first visit when there is no data yet
  // (and it wasn't seen before). Settings can open it again any time.
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(
    () =>
      !loadOnboardingSeen() &&
      transactions.length === 0 &&
      subscriptions.length === 0 &&
      plans.length === 0 &&
      savingsGoals.length === 0 &&
      Object.keys(targetsByPeriod.week).length === 0 &&
      Object.keys(targetsByPeriod.month).length === 0,
  )

  // Closing the tour (Skip, Close, Esc or the last step) marks it as seen.
  function closeOnboarding() {
    saveOnboardingSeen()
    setIsOnboardingOpen(false)
  }

  // Settings: weekly or monthly target. Returns false if the choice couldn't be saved.
  function changeTargetPeriod(id) {
    setTargetPeriodId(id)
    return saveTargetPeriodId(id)
  }

  // Changes and saves the theme (theme.js), from the header button or from Settings.
  function changeTheme(next) {
    setTheme(next)
    setThemeState(next)
  }

  // Saved transactions + every subscription charge up to today.
  // The pages use this list, so net money, the weekly target, the grid and the
  // pie chart all count subscriptions without extra code.
  const allTransactions = [...transactions, ...getSubscriptionCharges(subscriptions, todayString())]

  // Adds one subscription. Returns false if it couldn't be saved to localStorage.
  function addSubscription(subscription) {
    const next = [...subscriptions, subscription]
    setSubscriptions(next)
    return saveSubscriptions(next)
  }

  // Adds a new plan, or replaces the one with the same id (edited or renamed).
  // Returns false if it couldn't be saved to localStorage.
  function savePlan(plan) {
    const exists = plans.some((item) => item.id === plan.id)
    const next = exists ? plans.map((item) => (item.id === plan.id ? plan : item)) : [...plans, plan]
    setPlans(next)
    return savePlans(next)
  }

  function deletePlan(id) {
    const next = plans.filter((plan) => plan.id !== id)
    setPlans(next)
    return savePlans(next)
  }

  // Replaces one subscription with its edited version (applySubscriptionEdit).
  // Returns false if it couldn't be saved to localStorage.
  function updateSubscription(updated) {
    const next = subscriptions.map((sub) => (sub.id === updated.id ? updated : sub))
    setSubscriptions(next)
    return saveSubscriptions(next)
  }

  // Ends a subscription today: past charges stay, no new ones are added.
  function endSubscription(id) {
    const next = subscriptions.map((sub) => (sub.id === id ? { ...sub, endDate: todayString() } : sub))
    setSubscriptions(next)
    return saveSubscriptions(next)
  }

  // Adds a new jar, or replaces the one with the same id (edited, or money added).
  // Returns false if it couldn't be saved to localStorage.
  function saveSavingsGoal(goal) {
    const exists = savingsGoals.some((item) => item.id === goal.id)
    const next = exists ? savingsGoals.map((item) => (item.id === goal.id ? goal : item)) : [...savingsGoals, goal]
    setSavingsGoals(next)
    return saveSavingsGoals(next)
  }

  // Deletes a jar. If it was on Home, Home shows the first one left (see homeGoal above).
  function deleteSavingsGoal(id) {
    const next = savingsGoals.filter((goal) => goal.id !== id)
    setSavingsGoals(next)
    return saveSavingsGoals(next)
  }

  // Goals: "Show on Home" on a jar.
  function showGoalOnHome(id) {
    setHomeGoalId(id)
    return saveHomeGoalId(id)
  }

  // Adds one transaction. Returns false if it couldn't be saved to localStorage.
  function addTransaction(transaction) {
    const next = [...transactions, transaction]
    setTransactions(next)
    return saveTransactions(next)
  }

  // Removes the transaction with this id. Returns false if it couldn't be saved to localStorage.
  function deleteTransaction(id) {
    const next = transactions.filter((item) => item.id !== id)
    setTransactions(next)
    return saveTransactions(next)
  }

  // Sets the target of one period (of the chosen kind: week or month). amount = null removes it.
  // Returns false if it couldn't be saved to localStorage.
  function setTarget(periodKey, amount) {
    const next = { ...targets }
    if (amount === null) {
      delete next[periodKey]
    } else {
      next[periodKey] = amount
    }
    setTargetsByPeriod({ ...targetsByPeriod, [targetPeriodId]: next })
    return saveTargets(targetPeriodId, next)
  }

  return (
    <>
      <Header theme={theme} onChangeTheme={changeTheme} />
      <main className="page">
        {/* Can't save, storage full, or broken saved data: a note on every page */}
        <StorageBanner />
        {/* If a page crashes: a friendly message instead of a white page */}
        <ErrorBoundary key={location.pathname}>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  transactions={allTransactions}
                  targetPeriod={targetPeriod}
                  targets={targets}
                  targetsByPeriod={targetsByPeriod}
                  savingsGoal={homeGoal}
                  onAdd={addTransaction}
                  onSaveGoal={saveSavingsGoal}
                  onDeleteGoal={deleteSavingsGoal}
                />
              }
            />
            <Route
              path="/transactions"
              element={
                <Transactions
                  transactions={allTransactions}
                  subscriptions={subscriptions}
                  onAdd={addTransaction}
                  onDelete={deleteTransaction}
                  onAddSubscription={addSubscription}
                  onUpdateSubscription={updateSubscription}
                  onEndSubscription={endSubscription}
                />
              }
            />
            <Route
              path="/goals"
              element={
                <Goals
                  transactions={allTransactions}
                  targetPeriod={targetPeriod}
                  targets={targets}
                  targetsByPeriod={targetsByPeriod}
                  onSetTarget={setTarget}
                  savingsGoals={savingsGoals}
                  homeGoalId={homeGoal?.id ?? null}
                  onSaveGoal={saveSavingsGoal}
                  onDeleteGoal={deleteSavingsGoal}
                  onShowGoalOnHome={showGoalOnHome}
                />
              }
            />
            <Route
              path="/simulator"
              element={
                <Simulator
                  transactions={allTransactions}
                  plans={plans}
                  onSavePlan={savePlan}
                  onDeletePlan={deletePlan}
                />
              }
            />
            <Route path="/reports" element={<Reports transactions={allTransactions} />} />
            <Route path="/settings" element={<Settings
                  theme={theme}
                  onChangeTheme={changeTheme}
                  targetPeriodId={targetPeriodId}
                  onChangeTargetPeriod={changeTargetPeriod}
                  onShowOnboarding={() => setIsOnboardingOpen(true)}
                />} />
            {/* Unknown addresses go back to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ErrorBoundary>
      </main>
      {isOnboardingOpen && <Onboarding onClose={closeOnboarding} />}
    </>
  )
}

export default App
