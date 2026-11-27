import { getCategory } from '../utils/constants.js'
import { formatDate, formatMoney } from '../utils/format.js'

export default function TransactionList({ items, onEdit, onDelete, empty = 'Hozircha tranzaksiya yo‘q' }) {
  if (items.length === 0) return <p className="empty">{empty}</p>

  return (
    <ul className="tx-list">
      {items.map((t) => {
        const cat = getCategory(t.category)
        return (
          <li key={t.id} className="tx-item">
            <span className="tx-dot" style={{ background: cat.color }} />
            <div className="tx-main">
              <strong>{t.note || cat.name}</strong>
              <span className="muted">
                {cat.name} · {formatDate(t.date)}
              </span>
            </div>
            <span className={`tx-amount ${t.type}`}>
              {t.type === 'income' ? '+' : '−'}
              {formatMoney(t.amount)}
            </span>
            {(onEdit || onDelete) && (
              <div className="tx-actions">
                {onEdit && (
                  <button className="icon-btn" onClick={() => onEdit(t)} aria-label="Tahrirlash">
                    ✎
                  </button>
                )}
                {onDelete && (
                  <button className="icon-btn danger" onClick={() => onDelete(t)} aria-label="O‘chirish">
                    🗑
                  </button>
                )}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
