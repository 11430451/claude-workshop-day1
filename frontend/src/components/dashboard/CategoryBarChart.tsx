import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { useCategoryAnalysis } from '../../hooks/useCategoryAnalysis'
import { Spinner } from '../ui/Spinner'

const CAT_LABELS: Record<string, string> = {
  AUTO: 'Auto', HEALTH: 'Health', HOME: 'Home', LIFE: 'Life',
}

export function CategoryBarChart() {
  const { data, isLoading, isError } = useCategoryAnalysis()

  const chartData = data?.map(d => ({
    category: CAT_LABELS[d.category] ?? d.category,
    Premiums: Math.round(d.totalPremium / 1000),
    Claims: Math.round(d.totalClaimsValue / 1000),
  }))

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-sm font-semibold text-slate-700">Analysis by Category</h2>
      <p className="mb-4 text-xs text-slate-400">Premiums vs Claims ($ thousands)</p>
      {isLoading ? (
        <Spinner label="Loading chart…" />
      ) : isError || !chartData ? (
        <p className="py-8 text-center text-sm text-red-500">Failed to load category data.</p>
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
            <Bar dataKey="Premiums" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Claims" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
