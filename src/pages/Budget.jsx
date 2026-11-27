import { useState } from 'react'
import { useFinance } from '../context/FinanceContext.jsx'
import { useSelectedMonth } from '../hooks/useSelectedMonth.js'
import { useStats } from '../hooks/useStats.js'
import { CATEGORIES } from '../utils/constants.js'
import { formatMoney } from '../utils/format.js'
import PageHeader from '../components/PageHeader.jsx'
import ProgressBar from '../components/ProgressBar.jsx'

function BudgetRow({ category, limit, spent, onSave }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(limit ? String(limit) : '')

  const save = (e) => {
    e.preventDefault()
    onSave(Number(value) || 0)
    setEditing(false)
  }

  const left = limit - spent

  return (
    <div className="budget-row">
      <div className="budget-top">
        <span className="budget-name">
          <span className="tx-dot" style={{ background: category.color }} />
          {category.name}
        </span>
        {editing ? (
          <form onSubmit={save} className="inline-form">
            <input
              type="number"
              min="0"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Limit"
              autoFocus
            />
            <button className="btn primary sm" type="submit">OK</button>
          </form>
        ) : (
          <button className="link" onClick={() => setEditing(true)}>
            {limit ? 'O‘zgartirish' : 'Limit qo‘yish'}
          </button>
        )}
      </div>
      {limit ? (
        <>
          <ProgressBar value={spent} max={limit} color={category.color} />
          <div className="budget-bottom muted">
            <span>
              {formatMoney(spent)} / {formatMoney(limit)}
            </span>
            <span className={left < 0 ? 'expense-text' : ''}>
              {left >= 0 ? `${formatMoney(left)} qoldi` : `${formatMoney(-left)} oshib ketdi`}
            </span>
          </div>
        </>
      ) : (
        <p className="muted small">Bu oy sarflandi: {formatMoney(spent)}</p>
      )}
    </div>
  )
}

export default function Budget() {
  const { transactions, budgets, setBudget } = useFinance()
  const [month] = useSelectedMonth()
  const { byCategoryMap } = useStats(transactions, month)

  const totalLimit = Object.values(budgets).reduce((s, v) => s + v, 0)
  const totalSpent = Object.keys(budgets).reduce((s, id) => s + (byCategoryMap[id] ?? 0), 0)

  return (
    <>
      <PageHeader title="Byudjet" subtitle="Har bir kategoriya uchun oylik limit" />

      <section className="card budget-summary">
        <div>
          <span className="stat-label">Rejalashtirilgan</span>
          <strong className="stat-value">{formatMoney(totalLimit)}</strong>
        </div>
        <div>
          <span className="stat-label">Sarflangan</span>
          <strong className="stat-value">{formatMoney(totalSpent)}</strong>
        </div>
        <div className="budget-summary-bar">
          <ProgressBar value={totalSpent} max={totalLimit} color="var(--brand)" />
        </div>
      </section>

      <section className="card budget-list">
        {CATEGORIES.expense.map((c) => (
          <BudgetRow
            key={c.id + (budgets[c.id] ?? 0)}
            category={c}
            limit={budgets[c.id] ?? 0}
            spent={byCategoryMap[c.id] ?? 0}
            onSave={(amount) => setBudget(c.id, amount)}
          />
        ))}
      </section>
    </>
  )
}
