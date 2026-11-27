import { createContext, useContext, useReducer, useEffect, useMemo } from 'react'
import { generateSampleData, sampleBudgets } from '../utils/sampleData.js'
import { uid } from '../utils/format.js'

const STORAGE_KEY = 'fintrack-state-v1'

const FinanceContext = createContext(null)

const byDateDesc = (a, b) => b.date.localeCompare(a.date)

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        transactions: [{ ...action.payload, id: uid() }, ...state.transactions].sort(byDateDesc),
      }
    case 'UPDATE':
      return {
        ...state,
        transactions: state.transactions
          .map((t) => (t.id === action.payload.id ? action.payload : t))
          .sort(byDateDesc),
      }
    case 'DELETE':
      return { ...state, transactions: state.transactions.filter((t) => t.id !== action.id) }
    case 'SET_BUDGET': {
      const budgets = { ...state.budgets }
      if (action.amount > 0) budgets[action.category] = action.amount
      else delete budgets[action.category]
      return { ...state, budgets }
    }
    case 'RESET_DEMO':
      return { transactions: generateSampleData(), budgets: sampleBudgets }
    case 'CLEAR':
      return { transactions: [], budgets: {} }
    default:
      return state
  }
}

function init() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }
  return { transactions: generateSampleData(), budgets: sampleBudgets }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo(
    () => ({
      transactions: state.transactions,
      budgets: state.budgets,
      addTransaction: (payload) => dispatch({ type: 'ADD', payload }),
      updateTransaction: (payload) => dispatch({ type: 'UPDATE', payload }),
      deleteTransaction: (id) => dispatch({ type: 'DELETE', id }),
      setBudget: (category, amount) => dispatch({ type: 'SET_BUDGET', category, amount }),
      resetDemo: () => dispatch({ type: 'RESET_DEMO' }),
      clearAll: () => dispatch({ type: 'CLEAR' }),
    }),
    [state]
  )

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const ctx = useContext(FinanceContext)
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider')
  return ctx
}
