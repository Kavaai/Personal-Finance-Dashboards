import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const TransactionContext = createContext(null)
const STORAGE_KEY = 'personal-finance-transactions'

const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

function readStoredTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState(() => readStoredTransactions())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  const addTransaction = (transaction) => {
    const cleanTransaction = {
      id: makeId(),
      amount: Number(transaction.amount) || 0,
      type: transaction.type,
      category: transaction.category.trim(),
      date: transaction.date
    }

    setTransactions((current) => [cleanTransaction, ...current])
  }

  const clearTransactions = () => {
    setTransactions([])
  }

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + (Number(item.amount) || 0), 0)

    const totalExpenses = transactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + (Number(item.amount) || 0), 0)

    const balance = totalIncome - totalExpenses

    const expensesByCategory = transactions
      .filter((item) => item.type === 'expense')
      .reduce((acc, item) => {
        const key = item.category || 'Other'
        acc[key] = (acc[key] || 0) + (Number(item.amount) || 0)
        return acc
      }, {})

    return {
      totalIncome,
      totalExpenses,
      balance,
      expensesByCategory
    }
  }, [transactions])

  const value = useMemo(
    () => ({ transactions, addTransaction, clearTransactions, summary }),
    [transactions, summary]
  )

  return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>
}

export function useTransactions() {
  const context = useContext(TransactionContext)

  if (!context) {
    throw new Error('useTransactions must be used inside TransactionProvider')
  }

  return context
}
