export const CATEGORIES = {
  expense: [
    { id: 'food', name: 'Oziq-ovqat', color: '#f97316' },
    { id: 'transport', name: 'Transport', color: '#0ea5e9' },
    { id: 'home', name: 'Uy-joy', color: '#8b5cf6' },
    { id: 'health', name: 'Sog‘liq', color: '#ef4444' },
    { id: 'education', name: 'Ta’lim', color: '#14b8a6' },
    { id: 'fun', name: 'Ko‘ngilochar', color: '#ec4899' },
    { id: 'other', name: 'Boshqa', color: '#64748b' },
  ],
  income: [
    { id: 'salary', name: 'Maosh', color: '#22c55e' },
    { id: 'freelance', name: 'Frilans', color: '#84cc16' },
    { id: 'gift', name: 'Sovg‘a', color: '#eab308' },
    { id: 'other-income', name: 'Boshqa daromad', color: '#10b981' },
  ],
}

export const ALL_CATEGORIES = [...CATEGORIES.expense, ...CATEGORIES.income]

export const getCategory = (id) =>
  ALL_CATEGORIES.find((c) => c.id === id) ?? { id, name: id, color: '#94a3b8' }

export const MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr',
]
