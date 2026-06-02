import { useEffect, useRef, useState } from 'react'
import { useTransactions } from '../../hooks/useTransactions'
import { usePoliciesSearch } from '../../hooks/usePoliciesSearch'
import { Badge } from '../ui/Badge'
import { Spinner } from '../ui/Spinner'

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function fmtAmount(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

function pageWindow(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i)
  const pages: (number | '…')[] = []
  const add = (n: number) => { if (!pages.includes(n)) pages.push(n) }
  add(0)
  if (current > 2) pages.push('…')
  for (let i = Math.max(1, current - 1); i <= Math.min(total - 2, current + 1); i++) add(i)
  if (current < total - 3) pages.push('…')
  add(total - 1)
  return pages
}

export function RecentTransactions() {
  const [page, setPage]             = useState(0)
  const [startDate, setStartDate]   = useState('')
  const [endDate, setEndDate]       = useState('')
  const [searchInput, setSearchInput] = useState('')    // text box value
  const [appliedSearch, setAppliedSearch] = useState('')  // sent to transactions API
  const [showDrop, setShowDrop]     = useState(false)

  const dropRef = useRef<HTMLDivElement>(null)

  // Debounce: update the search query shown to policy autocomplete 300 ms after typing
  const [debouncedInput, setDebouncedInput] = useState('')
  useEffect(() => {
    const t = setTimeout(() => setDebouncedInput(searchInput), 300)
    return () => clearTimeout(t)
  }, [searchInput])

  const { data: suggestions } = usePoliciesSearch(debouncedInput)

  // Close dropdown on outside click
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setShowDrop(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const { data, isLoading, isError } = useTransactions(
    page, 10,
    startDate || undefined,
    endDate || undefined,
    appliedSearch || undefined,
  )

  function applySearch(term: string) {
    setAppliedSearch(term)
    setSearchInput(term)
    setShowDrop(false)
    setPage(0)
  }

  function clearAll() {
    setSearchInput(''); setAppliedSearch(''); setDebouncedInput('')
    setStartDate(''); setEndDate('')
    setShowDrop(false); setPage(0)
  }

  const hasFilter = appliedSearch || startDate || endDate

  return (
    <div className="rounded-xl bg-white shadow-sm">

      {/* ── Search box row ── */}
      <div className="px-5 pt-4 pb-3 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-3">

          {/* Policy search with autocomplete */}
          <div className="relative flex-1 min-w-[220px]" ref={dropRef}>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
              <svg className="h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by holder name or policy number…"
                value={searchInput}
                onChange={e => { setSearchInput(e.target.value); setShowDrop(true) }}
                onFocus={() => { if (searchInput.length >= 2) setShowDrop(true) }}
                onKeyDown={e => { if (e.key === 'Enter') applySearch(searchInput); if (e.key === 'Escape') setShowDrop(false) }}
                className="flex-1 bg-transparent text-xs text-slate-700 placeholder-slate-400 focus:outline-none"
              />
              {searchInput && (
                <button onClick={clearAll} className="text-slate-300 hover:text-slate-500 transition-colors text-sm leading-none">✕</button>
              )}
            </div>

            {/* Dropdown */}
            {showDrop && suggestions && suggestions.length > 0 && (
              <div className="absolute z-20 mt-1 w-full rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                {suggestions.map(p => (
                  <button
                    key={p.id}
                    onMouseDown={e => { e.preventDefault(); applySearch(p.holderName) }}
                    className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-slate-50 transition-colors"
                  >
                    <div>
                      <p className="text-xs font-medium text-slate-800">{p.holderName}</p>
                      <p className="text-xs text-slate-400 font-mono">{p.policyNumber}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge value={p.category} />
                      <Badge value={p.status} />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Date filters */}
          <div className="flex items-center gap-1.5">
            <label className="text-xs text-slate-500 whitespace-nowrap">From</label>
            <input type="date" value={startDate}
              onChange={e => { setStartDate(e.target.value); setPage(0) }}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <label className="text-xs text-slate-500 whitespace-nowrap">To</label>
            <input type="date" value={endDate}
              onChange={e => { setEndDate(e.target.value); setPage(0) }}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          {hasFilter && (
            <button onClick={clearAll}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-500 hover:bg-slate-50 transition-colors whitespace-nowrap">
              Clear all ✕
            </button>
          )}
        </div>

        {/* Active filter pill */}
        {appliedSearch && (
          <div className="mt-2 flex items-center gap-1.5">
            <span className="text-xs text-slate-400">Filtering by:</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
              {appliedSearch}
              <button onClick={() => { setAppliedSearch(''); setSearchInput(''); setPage(0) }} className="hover:text-indigo-900">✕</button>
            </span>
          </div>
        )}
      </div>

      {/* ── Table header ── */}
      <div className="flex items-center justify-between px-5 py-2.5">
        <h2 className="text-sm font-semibold text-slate-700">Recent Transactions</h2>
        <p className="text-xs text-slate-400">
          {data ? `${data.totalElements.toLocaleString()} record${data.totalElements !== 1 ? 's' : ''}` : '…'}
        </p>
      </div>

      {/* ── Body ── */}
      {isLoading ? (
        <Spinner label="Loading transactions…" />
      ) : isError || !data ? (
        <p className="py-8 text-center text-sm text-red-500">Failed to load transactions.</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-slate-100 text-left text-xs font-medium text-slate-500 uppercase tracking-wide bg-slate-50/60">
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
                    <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-400">
                      No transactions match the current filters.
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

          {/* ── Pagination ── */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              {data.totalElements > 0
                ? `${data.number * data.size + 1}–${Math.min((data.number + 1) * data.size, data.totalElements)} of ${data.totalElements.toLocaleString()}`
                : '0 results'}
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={data.number === 0}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Prev
              </button>

              {pageWindow(data.number, data.totalPages).map((p, i) =>
                p === '…' ? (
                  <span key={`ellipsis-${i}`} className="px-1.5 text-xs text-slate-400">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`min-w-[30px] rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                      p === data.number
                        ? 'border-indigo-500 bg-indigo-500 text-white'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {p + 1}
                  </button>
                )
              )}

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
