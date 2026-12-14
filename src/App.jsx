import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Transactions from './pages/Transactions.jsx'
import Goals from './pages/Goals.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'
import { loadTransactions, saveTransactions } from './storage.js'

function App() {
  // All income and expenses live here, so every page sees the same list.
  const [transactions, setTransactions] = useState(loadTransactions)

  // Adds one transaction. Returns false if it couldn't be saved to localStorage.
  function addTransaction(transaction) {
    const next = [...transactions, transaction]
    setTransactions(next)
    return saveTransactions(next)
  }

  return (
    <>
      <Header />
      <main className="page">
        <Routes>
          <Route
            path="/"
            element={<Home transactions={transactions} onAdd={addTransaction} />}
          />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/goals" element={<Goals />} />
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
