import { useSearchParams } from 'react-router-dom'
import { todayISO } from '../utils/format.js'

export function useSelectedMonth() {
  const [params, setParams] = useSearchParams()
  const month = params.get('month') ?? todayISO().slice(0, 7)

  const shift = (delta) => {
    const [y, m] = month.split('-').map(Number)
    const d = new Date(y, m - 1 + delta, 1)
    const next = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const p = new URLSearchParams(params)
    p.set('month', next)
    setParams(p)
  }

  return [month, shift]
}
