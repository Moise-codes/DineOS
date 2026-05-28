import { Bell, Search, User } from 'lucide-react'
import { useState } from 'react'

export default function Header({ title }) {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 sticky top-0 z-40">
      <div>
        <h1 className="text-xl font-bold text-text-primary">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {searchOpen ? (
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              autoFocus
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 w-64 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              onBlur={() => setSearchOpen(false)}
            />
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-xl hover:bg-gray-100 text-text-secondary transition-colors"
          >
            <Search size={20} />
          </button>
        )}

        <button className="relative p-2 rounded-xl hover:bg-gray-100 text-text-secondary transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-border">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <User size={18} className="text-primary" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-text-primary leading-none">Admin</p>
            <p className="text-xs text-text-secondary mt-0.5">Manager</p>
          </div>
        </div>
      </div>
    </header>
  )
}
