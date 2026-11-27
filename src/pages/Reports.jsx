import { useFinance } from '../context/FinanceContext.jsx'
import { useSelectedMonth } from '../hooks/useSelectedMonth.js'
import { useStats } from '../hooks/useStats.js'
import { getCategory } from '../utils/constants.js'
import { formatMoney, formatMonth } from '../utils/format.js'
import PageHeader from '../components/PageHeader.jsx'
import { MonthlyBars } from '../components/Charts.jsx'

function exportCSV(rows, month) {
  const header = ['Sana', 'Turi', 'Kategoriya', 'Summa', 'Izoh']
  const lines = rows.map((t) =>
    [t.date, t.type === 'income' ? 'Daromad' : 'Xarajat', getCategory(t.category).name, t.amount, t.note]
      .map((v) => `"${String(v).replaceAll('"', '""')}"`)
      .join(',')
  )
  const blob = new Blob(['﻿' + [header.join(','), ...lines].join('\n')], {
    type: 'text/csv;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `fintrack-${month}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export default function Reports() {
  const { transactions, resetDemo, clearAll } = useFinance()
  const [month] = useSelectedMonth()
  const stats = useStats(transactions, month)
  const prev = stats.monthly[stats.monthly.length - 2]
  const diff = prev && prev.expense > 0 ? Math.round(((stats.expense - prev.expense) / prev.expense) * 100) : null
  const top = stats.byCategory[0]
  const biggest = [...stats.inMonth].filter((t) => t.type === 'expense').sort((a, b) => b.amount - a.amount)[0]

  return (
    <>
      <PageHeader title="Hisobotlar" subtitle={`${formatMonth(month)} tahlili`}>
        <button className="btn ghost" onClick={() => exportCSV(stats.inMonth, month)} disabled={!stats.inMonth.length}>
          ⇩ CSV yuklab olish
        </button>
      </PageHeader>

      <section className="insights">
        <div className="card insight">
          <span className="stat-label">O‘tgan oyga nisbatan</span>
          <strong className={diff > 0 ? 'expense-text' : 'income-text'}>
            {diff === null ? '—' : `${diff > 0 ? '+' : ''}${diff}%`}
          </strong>
          <span className="muted small">xarajatlar o‘zgarishi</span>
        </div>
        <div className="card insight">
          <span className="stat-label">Eng ko‘p sarflangan</span>
          <strong>{top ? top.name : '—'}</strong>
          <span className="muted small">{top ? formatMoney(top.value) : 'ma’lumot yo‘q'}</span>
        </div>
        <div className="card insight">
          <span className="stat-label">Eng katta xarajat</span>
          <strong>{biggest ? formatMoney(biggest.amount) : '—'}</strong>
          <span className="muted small">{biggest ? biggest.note || getCategory(biggest.category).name : ''}</span>
        </div>
      </section>

      <section className="card">
        <h3>Daromad va xarajat dinamikasi</h3>
        <MonthlyBars data={stats.monthly} />
      </section>

      <section className="card">
        <h3>Kategoriyalar bo‘yicha</h3>
        {stats.byCategory.length === 0 ? (
          <p className="empty">Bu oyda xarajat yo‘q</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Kategoriya</th>
                <th>Summa</th>
                <th>Ulushi</th>
              </tr>
            </thead>
            <tbody>
              {stats.byCategory.map((c) => (
                <tr key={c.id}>
                  <td>
                    <span className="tx-dot" style={{ background: c.color }} /> {c.name}
                  </td>
                  <td>{formatMoney(c.value)}</td>
                  <td>{Math.round((c.value / stats.expense) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="card danger-zone">
        <h3>Ma’lumotlar</h3>
        <p className="muted small">Ma’lumotlar faqat sizning brauzeringizda (localStorage) saqlanadi.</p>
        <div className="form-actions start">
          <button className="btn ghost" onClick={resetDemo}>Demo ma’lumotlarni tiklash</button>
          <button
            className="btn danger"
            onClick={() => window.confirm('Barcha ma’lumotlar o‘chirilsinmi?') && clearAll()}
          >
            Hammasini tozalash
          </button>
        </div>
      </section>
    </>
  )
}
