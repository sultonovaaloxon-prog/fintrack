import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Legend,
} from 'recharts'
import { formatMoney, formatShort } from '../utils/format.js'

const tooltipFormatter = (value) => formatMoney(value)

export function CategoryPie({ data }) {
  if (data.length === 0) return <p className="empty">Bu oyda xarajat yo‘q</p>
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="pie-wrap">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={2}>
            {data.map((d) => (
              <Cell key={d.id} fill={d.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip formatter={tooltipFormatter} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="legend">
        {data.map((d) => (
          <li key={d.id}>
            <span className="tx-dot" style={{ background: d.color }} />
            <span>{d.name}</span>
            <span className="muted">{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function MonthlyBars({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} />
        <YAxis tickFormatter={formatShort} tickLine={false} axisLine={false} width={72} />
        <Tooltip formatter={tooltipFormatter} cursor={{ fill: 'var(--hover)' }} />
        <Legend />
        <Bar dataKey="income" name="Daromad" fill="#22c55e" radius={[6, 6, 0, 0]} />
        <Bar dataKey="expense" name="Xarajat" fill="#f97316" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
