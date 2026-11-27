import { useMemo } from 'react'
import { MONTHS, getCategory } from '../utils/constants.js'
import { monthKey } from '../utils/format.js'

const sum = (list) => list.reduce((s, t) => s + t.amount, 0)

export function useStats(transactions, month) {
  return useMemo(() => {
    const inMonth = transactions.filter((t) => monthKey(t.date) === month)
    const income = sum(inMonth.filter((t) => t.type === 'income'))
    const expense = sum(inMonth.filter((t) => t.type === 'expense'))
    const balance = transactions.reduce(
      (s, t) => s + (t.type === 'income' ? t.amount : -t.amount),
      0
    )

    const byCategoryMap = {}
    inMonth
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        byCategoryMap[t.category] = (byCategoryMap[t.category] ?? 0) + t.amount
      })
    const byCategory = Object.entries(byCategoryMap)
      .map(([id, value]) => ({ ...getCategory(id), value }))
      .sort((a, b) => b.value - a.value)

    const [y, m] = month.split('-').map(Number)
    const monthly = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date(y, m - 1 - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const items = transactions.filter((t) => monthKey(t.date) === key)
      monthly.push({
        key,
        name: MONTHS[d.getMonth()].slice(0, 3),
        income: sum(items.filter((t) => t.type === 'income')),
        expense: sum(items.filter((t) => t.type === 'expense')),
      })
    }

    const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0

    return { inMonth, income, expense, balance, byCategory, byCategoryMap, monthly, savingsRate }
  }, [transactions, month])
}
