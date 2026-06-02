import { useDashboardSummary } from '../../hooks/useDashboardSummary'
import { StatCard } from '../ui/StatCard'
import { Spinner } from '../ui/Spinner'

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(n)
}

function fmtCurrency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

const SKELETON_CARDS = [
  { label: 'Total Policies', accent: 'bg-indigo-600' },
  { label: 'Active Policies', accent: 'bg-emerald-500' },
  { label: 'Total Claims', accent: 'bg-amber-500' },
  { label: 'Premium Collected', accent: 'bg-sky-500' },
]

export function PolicyOverview() {
  const { data, isLoading, isError } = useDashboardSummary()

  if (isError) return <p className="text-red-500 text-sm">Failed to load summary.</p>

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {SKELETON_CARDS.map(c => (
          <div key={c.label} className="flex flex-col gap-3 rounded-xl bg-white p-5 shadow-sm">
            <div className={`h-1 w-10 rounded-full ${c.accent}`} />
            <p className="text-sm font-medium text-slate-500">{c.label}</p>
            <div className="flex items-center gap-2">
              <div className="h-8 w-16 animate-pulse rounded bg-slate-100" />
            </div>
            <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard
        label="Total Policies"
        value={fmt(data!.totalPolicies)}
        sub={`${fmt(data!.activePolicies)} active`}
        accent="bg-indigo-600"
      />
      <StatCard
        label="Active Policies"
        value={fmt(data!.activePolicies)}
        sub={`${Math.round((data!.activePolicies / data!.totalPolicies) * 100)}% of total`}
        accent="bg-emerald-500"
      />
      <StatCard
        label="Total Claims"
        value={fmt(data!.totalClaims)}
        sub={`${fmt(data!.pendingClaims)} pending`}
        accent="bg-amber-500"
      />
      <StatCard
        label="Premium Collected"
        value={fmtCurrency(data!.totalPremiumCollected)}
        sub={`Claims: ${fmtCurrency(data!.totalClaimsValue)}`}
        accent="bg-sky-500"
      />
    </div>
  )
}
