import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { useBudgetComparison } from '../../hooks/useBudgetComparison'
import { Spinner } from '../ui/Spinner'

const CAT_LABELS: Record<string, string> = {
  AUTO: 'Auto', HEALTH: 'Health', HOME: 'Home', LIFE: 'Life',
}

export function BudgetVsActual() {
  const { data, isLoading, isError } = useBudgetComparison()

  const chartData = data?.map(d => ({
    category: CAT_LABELS[d.category] ?? d.category,
    Budgeted: Math.round(d.budgeted / 1000),
    Actual: Math.round(d.actual / 1000),
    variancePct: d.variancePct,
  }))

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-sm font-semibold text-slate-700">Budget vs Actual</h2>
      <p className="mb-4 text-xs text-slate-400">Annual targets vs YTD spend ($ thousands)</p>
      {isLoading ? (
        <Spinner label="Loading chart…" />
      ) : isError || !chartData ? (
        <p className="py-8 text-center text-sm text-red-500">Failed to load budget data.</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} barCategoryGap="30%" barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="category" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} unit="k" />
            <Tooltip
              formatter={(val: number, name: string) => [`$${val}k`, name]}
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,.08)' }}
            />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Budgeted" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Actual" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
