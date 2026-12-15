import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Transactions from './pages/Transactions.jsx'
import Goals from './pages/Goals.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'
import { TARGET_PERIOD } from './period.js'
import {
  loadSavingsGoal,
  loadTargets,
  loadTransactions,
  saveSavingsGoal,
  saveTargets,
  saveTransactions,
} from './storage.js'

function App() {
  // All data lives here, so every page sees the same values.
  const [transactions, setTransactions] = useState(loadTransactions)
  const [targets, setTargets] = useState(() => loadTargets(TARGET_PERIOD.id))
  const [savingsGoal, setSavingsGoal] = useState(loadSavingsGoal)

  // Saves the savings goal. goal = null removes it.
  // Returns false if it couldn't be saved to localStorage.
  function updateSavingsGoal(goal) {
    setSavingsGoal(goal)
    return saveSavingsGoal(goal)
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

  // Sets the target of one period. amount = null removes it.
  // Returns false if it couldn't be saved to localStorage.
  function setTarget(periodKey, amount) {
    const next = { ...targets }
    if (amount === null) {
      delete next[periodKey]
    } else {
      next[periodKey] = amount
    }
    setTargets(next)
    return saveTargets(TARGET_PERIOD.id, next)
  }

  return (
    <>
      <Header />
      <main className="page">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                transactions={transactions}
                targets={targets}
                savingsGoal={savingsGoal}
                onAdd={addTransaction}
                onSaveGoal={updateSavingsGoal}
              />
            }
          />
          <Route
            path="/transactions"
            element={
              <Transactions
                transactions={transactions}
                onAdd={addTransaction}
                onDelete={deleteTransaction}
              />
            }
          />
          <Route
            path="/goals"
            element={
              <Goals
                transactions={transactions}
                targets={targets}
                onSetTarget={setTarget}
                savingsGoal={savingsGoal}
                onSaveGoal={updateSavingsGoal}
              />
            }
          />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          {/* Unknown addresses go back to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}

export default App
