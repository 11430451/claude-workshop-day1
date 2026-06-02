import { useState } from 'react'
import { useTransactions } from '../../hooks/useTransactions'
import { Badge } from '../ui/Badge'
import { Spinner } from '../ui/Spinner'

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function fmtAmount(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

export function RecentTransactions() {
  const [page, setPage] = useState(0)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const { data, isLoading, isError } = useTransactions(page, 10, startDate || undefined, endDate || undefined)

  function handleStartDate(v: string) { setStartDate(v); setPage(0) }
  function handleEndDate(v: string)   { setEndDate(v);   setPage(0) }
  function clearFilter()              { setStartDate(''); setEndDate(''); setPage(0) }

  const hasFilter = startDate || endDate

  return (
    <div className="rounded-xl bg-white shadow-sm">
      {/* Header + date filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-slate-100">
        <div>
          <h2 className="text-sm font-semibold text-slate-700">Recent Transactions</h2>
          <p className="text-xs text-slate-400">
            {data ? `${data.totalElements} record${data.totalElements !== 1 ? 's' : ''}${hasFilter ? ' (filtered)' : ''}` : '…'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <label className="text-xs text-slate-500 whitespace-nowrap">From</label>
            <input
              type="date"
              value={startDate}
              onChange={e => handleStartDate(e.target.value)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <label className="text-xs text-slate-500 whitespace-nowrap">To</label>
            <input
              type="date"
              value={endDate}
              onChange={e => handleEndDate(e.target.value)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          {hasFilter && (
            <button
              onClick={clearFilter}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-500 hover:bg-slate-50 transition-colors"
            >
              Clear ✕
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      {isLoading ? (
        <Spinner label="Loading transactions…" />
      ) : isError || !data ? (
        <p className="py-8 text-center text-sm text-red-500">Failed to load transactions.</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
                  <th className="px-5 py-3">Policy #</th>
                  <th className="px-5 py-3">Holder</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3 text-right">Amount</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data.content.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-400">
                      No transactions match the selected date range.
                    </td>
                  </tr>
                ) : (
                  data.content.map(tx => (
                    <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3 font-mono text-xs text-indigo-600">{tx.policyNumber}</td>
                      <td className="px-5 py-3 font-medium text-slate-700">{tx.holderName}</td>
                      <td className="px-5 py-3"><Badge value={tx.type} /></td>
                      <td className="px-5 py-3 text-right font-medium text-slate-800">{fmtAmount(tx.amount)}</td>
                      <td className="px-5 py-3 text-slate-500 whitespace-nowrap">{fmtDate(tx.transactionDate)}</td>
                      <td className="px-5 py-3"><Badge value={tx.status} /></td>
                      <td className="px-5 py-3 text-slate-400 max-w-xs truncate">{tx.description}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              Page {data.number + 1} of {data.totalPages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={data.number === 0}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Prev
              </button>
              <button
                onClick={() => setPage(p => Math.min(data.totalPages - 1, p + 1))}
                disabled={data.number >= data.totalPages - 1}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
