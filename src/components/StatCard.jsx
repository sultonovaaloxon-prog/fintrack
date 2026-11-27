import { formatMoney } from '../utils/format.js'

export default function StatCard({ label, value, tone = 'default', hint, raw }) {
  return (
    <div className={`card stat stat-${tone}`}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{raw ?? formatMoney(value)}</strong>
      {hint && <span className="stat-hint">{hint}</span>}
    </div>
  )
}
