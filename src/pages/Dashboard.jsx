import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useFinance } from '../context/FinanceContext.jsx'
import { useSelectedMonth } from '../hooks/useSelectedMonth.js'
import { useStats } from '../hooks/useStats.js'
import { getCategory } from '../utils/constants.js'
import { formatMoney } from '../utils/format.js'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import Modal from '../components/Modal.jsx'
import TransactionForm from '../components/TransactionForm.jsx'
import TransactionList from '../components/TransactionList.jsx'
import { CategoryPie, MonthlyBars } from '../components/Charts.jsx'

export default function Dashboard() {
  const { transactions, budgets, addTransaction } = useFinance()
  const [month] = useSelectedMonth()
  const stats = useStats(transactions, month)
  const [open, setOpen] = useState(false)
  const { search } = useLocation()

  const alerts = Object.entries(budgets)
    .map(([id, limit]) => ({ ...getCategory(id), limit, spent: stats.byCategoryMap[id] ?? 0 }))
    .filter((b) => b.spent >= b.limit * 0.8)

  return (
    <>
      <PageHeader title="Bosh sahifa" subtitle="Oylik moliyaviy holatingiz">
        <button className="btn primary" onClick={() => setOpen(true)}>
          + Qo‘shish
        </button>
      </PageHeader>

      <section className="stats-grid">
        <StatCard label="Umumiy balans" value={stats.balance} tone="brand" />
        <StatCard label="Oylik daromad" value={stats.income} tone="income" />
        <StatCard label="Oylik xarajat" value={stats.expense} tone="expense" />
        <StatCard
          label="Tejash darajasi"
          raw={`${stats.savingsRate}%`}
          hint={`${formatMoney(stats.income - stats.expense)} tejaldi`}
        />
      </section>

      {alerts.length > 0 && (
        <section className="alerts">
          {alerts.map((a) => (
            <div key={a.id} className={`alert ${a.spent > a.limit ? 'over' : 'warn'}`}>
              <strong>{a.name}</strong>:{' '}
              {a.spent > a.limit
                ? `limitdan ${formatMoney(a.spent - a.limit)} oshib ketdi`
                : `limitning ${Math.round((a.spent / a.limit) * 100)}% ishlatildi`}
            </div>
          ))}
        </section>
      )}

      <section className="grid-2">
        <div className="card">
          <h3>Oxirgi 6 oy</h3>
          <MonthlyBars data={stats.monthly} />
        </div>
        <div className="card">
          <h3>Xarajatlar kategoriyalar bo‘yicha</h3>
          <CategoryPie data={stats.byCategory} />
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h3>So‘nggi tranzaksiyalar</h3>
          <Link to={{ pathname: '/transactions', search }} className="link">
            Barchasi →
          </Link>
        </div>
        <TransactionList items={stats.inMonth.slice(0, 5)} empty="Bu oyda tranzaksiya yo‘q" />
      </section>

      {open && (
        <Modal title="Yangi tranzaksiya" onClose={() => setOpen(false)}>
          <TransactionForm
            onCancel={() => setOpen(false)}
            onSubmit={(data) => {
              addTransaction(data)
              setOpen(false)
            }}
          />
        </Modal>
      )}
    </>
  )
}
