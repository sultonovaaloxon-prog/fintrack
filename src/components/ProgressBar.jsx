export default function ProgressBar({ value, max, color }) {
  const percent = max > 0 ? Math.round((value / max) * 100) : 0
  const status = percent >= 100 ? 'over' : percent >= 80 ? 'warn' : 'ok'

  return (
    <div className={`progress ${status}`}>
      <div
        className="progress-fill"
        style={{ width: `${Math.min(percent, 100)}%`, background: status === 'ok' ? color : undefined }}
      />
    </div>
  )
}
