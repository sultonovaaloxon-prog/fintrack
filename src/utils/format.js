import { MONTHS } from './constants.js'

export const formatMoney = (value) =>
  new Intl.NumberFormat('ru-RU').format(Math.round(value)) + ' so‘m'

export const formatShort = (value) => {
  if (Math.abs(value) >= 1_000_000) return (value / 1_000_000).toFixed(1) + ' mln'
  if (Math.abs(value) >= 1_000) return Math.round(value / 1_000) + ' ming'
  return String(value)
}

export const formatDate = (iso) => {
  const [y, m, d] = iso.split('-')
  return `${d}.${m}.${y}`
}

export const formatMonth = (key) => {
  const [y, m] = key.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}

export const monthKey = (iso) => iso.slice(0, 7)

export const todayISO = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
