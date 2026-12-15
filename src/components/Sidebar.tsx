import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Users, BarChart2, FileText, Settings } from 'lucide-react'

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Users', path: '/users', icon: Users },
  { label: 'Analytics', path: '/analytics', icon: BarChart2 },
  { label: 'Reports', path: '/reports', icon: FileText },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside
      className="w-64 flex flex-col py-6 px-4 gap-1"
      style={{ backgroundColor: 'var(--neutral-100)' }}
    >
      <div className="flex items-center gap-2 px-2 pb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg"
          style={{ backgroundColor: 'var(--functional-primary-normal)' }}
        >
          A
        </div>
        <span className="text-lg font-semibold" style={{ color: 'var(--text-heading)' }}>
          Admin Panel
        </span>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'text-white shadow-sm' : 'hover:bg-black/5'
              }`}
              style={{
                backgroundColor: isActive ? 'var(--functional-primary-normal)' : 'transparent',
                color: isActive ? 'var(--text-button)' : 'var(--text-normal)',
              }}
            >
              <Icon size={20} />
              <span className="flex-1">{item.label}</span>
              <span className="text-xs opacity-70">→</span>
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto px-3 py-3 rounded-xl" style={{ backgroundColor: 'var(--neutral-200)' }}>
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-medium text-sm"
            style={{ background: 'linear-gradient(135deg, var(--red-500), var(--orange-500))' }}
          >
            ВС
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium" style={{ color: 'var(--text-heading)' }}>Виктор Савицкий</p>
            <p className="text-[10px]" style={{ color: 'var(--text-disabled)' }}>Администратор</p>
          </div>
        </div>
      </div>
    </aside>
  )
}