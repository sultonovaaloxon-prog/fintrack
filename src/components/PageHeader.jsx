import { useSelectedMonth } from '../hooks/useSelectedMonth.js'
import { formatMonth } from '../utils/format.js'

export default function PageHeader({ title, subtitle, children, withMonth = true }) {
  const [month, shift] = useSelectedMonth()

  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      <div className="header-actions">
        {withMonth && (
          <div className="month-switch">
            <button onClick={() => shift(-1)} aria-label="Oldingi oy">‹</button>
            <span>{formatMonth(month)}</span>
            <button onClick={() => shift(1)} aria-label="Keyingi oy">›</button>
          </div>
        )}
        {children}
      </div>
    </header>
  )
}
