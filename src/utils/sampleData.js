import { uid } from './format.js'

const pad = (n) => String(n).padStart(2, '0')

const dateOf = (monthsAgo, day) => {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() - monthsAgo)
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(Math.min(day, last))}`
}

const template = [
  ['income', 'salary', 8_000_000, 5, 'Oylik maosh'],
  ['income', 'freelance', 1_500_000, 18, 'Landing sahifa buyurtmasi'],
  ['expense', 'home', 2_500_000, 2, 'Ijara to‘lovi'],
  ['expense', 'food', 1_200_000, 7, 'Supermarket'],
  ['expense', 'food', 450_000, 21, 'Bozor'],
  ['expense', 'transport', 350_000, 9, 'Taksi va metro'],
  ['expense', 'education', 900_000, 3, 'Kurs to‘lovi'],
  ['expense', 'fun', 300_000, 14, 'Kino va kafe'],
  ['expense', 'health', 200_000, 25, 'Dorixona'],
]

export function generateSampleData() {
  const today = new Date().getDate()
  const list = []
  for (let m = 5; m >= 0; m--) {
    const k = 1 + ((m * 7) % 5) / 10
    template.forEach(([type, category, amount, day, note]) => {
      if (m === 0 && day > today) return
      list.push({
        id: uid(),
        type,
        category,
        amount: type === 'income' ? amount : Math.round((amount * k) / 1000) * 1000,
        date: dateOf(m, day),
        note,
      })
    })
  }
  return list.sort((a, b) => b.date.localeCompare(a.date))
}

export const sampleBudgets = {
  food: 2_000_000,
  transport: 500_000,
  fun: 400_000,
  home: 2_500_000,
}
