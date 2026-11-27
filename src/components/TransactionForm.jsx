import { useState } from 'react'
import { CATEGORIES } from '../utils/constants.js'
import { todayISO } from '../utils/format.js'

const empty = { type: 'expense', category: 'food', amount: '', date: todayISO(), note: '' }

export default function TransactionForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ? { ...initial, amount: String(initial.amount) } : empty)
  const [errors, setErrors] = useState({})

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const changeType = (type) =>
    setForm((f) => ({ ...f, type, category: CATEGORIES[type][0].id }))

  const validate = () => {
    const e = {}
    const amount = Number(form.amount)
    if (!form.amount || Number.isNaN(amount) || amount <= 0) e.amount = 'Summani to‘g‘ri kiriting'
    if (amount > 1_000_000_000) e.amount = 'Summa juda katta'
    if (!form.date) e.date = 'Sanani tanlang'
    if (form.date > todayISO()) e.date = 'Kelajakdagi sana bo‘lishi mumkin emas'
    if (form.note.length > 80) e.note = 'Izoh 80 belgidan oshmasin'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ ...form, amount: Number(form.amount), note: form.note.trim() })
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="type-toggle">
        <button
          type="button"
          className={form.type === 'expense' ? 'active expense' : ''}
          onClick={() => changeType('expense')}
        >
          Xarajat
        </button>
        <button
          type="button"
          className={form.type === 'income' ? 'active income' : ''}
          onClick={() => changeType('income')}
        >
          Daromad
        </button>
      </div>

      <label>
        Summa (so‘m)
        <input
          type="number"
          inputMode="numeric"
          min="0"
          value={form.amount}
          onChange={(e) => update('amount', e.target.value)}
          placeholder="Masalan, 150000"
          autoFocus
        />
        {errors.amount && <span className="error">{errors.amount}</span>}
      </label>

      <label>
        Kategoriya
        <select value={form.category} onChange={(e) => update('category', e.target.value)}>
          {CATEGORIES[form.type].map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Sana
        <input type="date" value={form.date} max={todayISO()} onChange={(e) => update('date', e.target.value)} />
        {errors.date && <span className="error">{errors.date}</span>}
      </label>

      <label>
        Izoh
        <input
          type="text"
          value={form.note}
          onChange={(e) => update('note', e.target.value)}
          placeholder="Masalan, Supermarket"
        />
        {errors.note && <span className="error">{errors.note}</span>}
      </label>

      <div className="form-actions">
        <button type="button" className="btn ghost" onClick={onCancel}>
          Bekor qilish
        </button>
        <button type="submit" className="btn primary">
          {initial ? 'Saqlash' : 'Qo‘shish'}
        </button>
      </div>
    </form>
  )
}
