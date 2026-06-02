type Status = 'ACTIVE' | 'LAPSED' | 'CANCELLED' | 'EXPIRED' |
              'PENDING' | 'APPROVED' | 'REJECTED' | 'SETTLED' |
              'COMPLETED' | 'FAILED' |
              'PREMIUM' | 'CLAIM_PAYMENT' | 'REFUND'

const colorMap: Record<string, string> = {
  ACTIVE:        'bg-emerald-100 text-emerald-700',
  APPROVED:      'bg-emerald-100 text-emerald-700',
  SETTLED:       'bg-emerald-100 text-emerald-700',
  COMPLETED:     'bg-emerald-100 text-emerald-700',
  PENDING:       'bg-amber-100 text-amber-700',
  LAPSED:        'bg-amber-100 text-amber-700',
  CANCELLED:     'bg-red-100 text-red-700',
  REJECTED:      'bg-red-100 text-red-700',
  FAILED:        'bg-red-100 text-red-700',
  EXPIRED:       'bg-slate-100 text-slate-600',
  PREMIUM:       'bg-indigo-100 text-indigo-700',
  CLAIM_PAYMENT: 'bg-sky-100 text-sky-700',
  REFUND:        'bg-purple-100 text-purple-700',
}

const labelMap: Record<string, string> = {
  CLAIM_PAYMENT: 'Claim Payment',
}

interface BadgeProps { value: Status | string }

export function Badge({ value }: BadgeProps) {
  const cls = colorMap[value] ?? 'bg-slate-100 text-slate-600'
  const label = labelMap[value] ?? value.charAt(0) + value.slice(1).toLowerCase()
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {label}
    </span>
  )
}
