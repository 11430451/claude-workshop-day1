const navItems = [
  { label: 'Dashboard', icon: '⬛' },
  { label: 'Policies', icon: '📄' },
  { label: 'Claims', icon: '📋' },
  { label: 'Transactions', icon: '💳' },
  { label: 'Reports', icon: '📊' },
]

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-10 flex w-56 flex-col bg-[#0b1f45] text-white">
      <div className="flex h-16 items-center gap-2 px-5 border-b border-[#1a3566]">
        <span className="text-blue-300 text-xl">⚡</span>
        <span className="font-semibold text-sm leading-tight text-white">Insurance<br />Claims Portal</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item, i) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors
              ${i === 0
                ? 'bg-indigo-500 text-white font-medium shadow-sm'
                : 'text-blue-200 hover:bg-[#1a3566] hover:text-white'}`}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="px-5 py-4 border-t border-[#1a3566]">
        <p className="text-xs text-blue-300/60">v1.0.0 · Claims Portal</p>
      </div>
    </aside>
  )
}
