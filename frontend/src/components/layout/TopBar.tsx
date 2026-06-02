export function TopBar() {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <header className="flex h-16 items-center justify-between bg-white px-6 shadow-sm">
      <div>
        <h1 className="text-lg font-semibold text-slate-800">Policy Overview Dashboard</h1>
        <p className="text-xs text-slate-400">{today}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white text-sm font-medium">
          SK
        </div>
      </div>
    </header>
  )
}
