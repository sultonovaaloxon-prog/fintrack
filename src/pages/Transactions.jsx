import { useMemo, useState } from 'react'
import { useFinance } from '../context/FinanceContext.jsx'
import { useSelectedMonth } from '../hooks/useSelectedMonth.js'
import { ALL_CATEGORIES } from '../utils/constants.js'
import { formatMoney, monthKey } from '../utils/format.js'
import PageHeader from '../components/PageHeader.jsx'
import Modal from '../components/Modal.jsx'
import TransactionForm from '../components/TransactionForm.jsx'
import TransactionList from '../components/TransactionList.jsx'

export default function Transactions() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinance()
  const [month] = useSelectedMonth()
  const [type, setType] = useState('all')
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('date-desc')
  const [editing, setEditing] = useState(null)
  const [removing, setRemoving] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = transactions.filter(
      (t) =>
        monthKey(t.date) === month &&
        (type === 'all' || t.type === type) &&
        (category === 'all' || t.category === category) &&
        (!q || t.note.toLowerCase().includes(q))
    )
    const sorters = {
      'date-desc': (a, b) => b.date.localeCompare(a.date),
      'date-asc': (a, b) => a.date.localeCompare(b.date),
      'amount-desc': (a, b) => b.amount - a.amount,
      'amount-asc': (a, b) => a.amount - b.amount,
    }
    return [...list].sort(sorters[sort])
  }, [transactions, month, type, category, query, sort])

  const total = filtered.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0)

  const closeForm = () => setEditing(null)

  return (
    <>
      <PageHeader title="Tranzaksiyalar" subtitle="Barcha daromad va xarajatlar">
        <button className="btn primary" onClick={() => setEditing('new')}>
          + Qo‘shish
        </button>
      </PageHeader>

      <section className="card filters">
        <input
          type="search"
          placeholder="Izoh bo‘yicha qidirish…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">Barcha turlar</option>
          <option value="income">Daromad</option>
          <option value="expense">Xarajat</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">Barcha kategoriyalar</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="date-desc">Avval yangilari</option>
          <option value="date-asc">Avval eskilari</option>
          <option value="amount-desc">Summa: kattadan</option>
          <option value="amount-asc">Summa: kichikdan</option>
        </select>
      </section>

      <section className="card">
        <div className="card-head">
          <h3>{filtered.length} ta yozuv</h3>
          <span className={total >= 0 ? 'income-text' : 'expense-text'}>
            Natija: {total >= 0 ? '+' : '−'}
            {formatMoney(Math.abs(total))}
          </span>
        </div>
        <TransactionList
          items={filtered}
          onEdit={(t) => setEditing(t)}
          onDelete={(t) => setRemoving(t)}
          empty="Filtrga mos tranzaksiya topilmadi"
        />
      </section>

      {editing && (
        <Modal title={editing === 'new' ? 'Yangi tranzaksiya' : 'Tahrirlash'} onClose={closeForm}>
          <TransactionForm
            initial={editing === 'new' ? null : editing}
            onCancel={closeForm}
            onSubmit={(data) => {
              if (editing === 'new') addTransaction(data)
              else updateTransaction(data)
              closeForm()
            }}
          />
        </Modal>
      )}

      {removing && (
        <Modal title="O‘chirishni tasdiqlang" onClose={() => setRemoving(null)}>
          <p>
            “{removing.note || 'Tranzaksiya'}” ({formatMoney(removing.amount)}) o‘chirilsinmi?
          </p>
          <div className="form-actions">
            <button className="btn ghost" onClick={() => setRemoving(null)}>
              Yo‘q
            </button>
            <button
              className="btn danger"
              onClick={() => {
                deleteTransaction(removing.id)
                setRemoving(null)
              }}
            >
              Ha, o‘chirish
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
