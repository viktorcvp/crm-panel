import React from 'react'
import { Download, Bell, Search } from 'lucide-react'

const customers = [
  { id: 1, name: 'Alyvia Kelley', status: 'Approved', email: 'a.kelley@gmail.com', dob: '1978-06-18' },
  { id: 2, name: 'Jaiden Nixon', status: 'Approved', email: 'jaiden.n@gmail.com', dob: '1963-09-30' },
  { id: 3, name: 'Ace Foley', status: 'Blocked', email: 'ace.fo@yahoo.com', dob: '1985-12-09' },
  { id: 4, name: 'Nikolai Schmidt', status: 'Rejected', email: 'nikolai.schmidt1964@outlook.com', dob: '1956-03-22' },
  { id: 5, name: 'Clayton Charles', status: 'Approved', email: 'me@clayton.com', dob: '1971-10-14' },
]

function exportCSV() {
  const header = ['ID', 'Name', 'Status', 'Email', 'Date of Birth']
  const rows = customers.map((c) => [c.id, c.name, c.status, c.email, c.dob])
  const csv = [header, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'customers.csv'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function Header() {
  return (
    <header
      className="h-16 flex items-center justify-between px-6 border-b"
      style={{
        backgroundColor: 'var(--neutral-100)',
        borderColor: 'var(--neutral-200)',
      }}
    >
      <div>
        <h1 className="text-lg font-semibold" style={{ color: 'var(--text-heading)' }}>
          Dashboard
        </h1>
        <p className="text-xs" style={{ color: 'var(--text-disabled)' }}>
          Overview of your admin panel
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-disabled)' }} />
          <input
            type="text"
            placeholder="Search..."
            className="rounded-lg pl-10 pr-4 py-2 text-sm w-64 outline-none focus:ring-2"
            style={{
              backgroundColor: 'var(--neutral-200)',
              color: 'var(--text-normal)',
            }}
          />
        </div>
        <button className="relative p-2 rounded-lg hover:bg-black/5 transition-colors">
          <Bell size={20} style={{ color: 'var(--text-normal)' }} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--functional-danger-normal)' }} />
        </button>
        <button
          onClick={exportCSV}
          className="text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 border-0 cursor-pointer"
          style={{
            backgroundColor: 'var(--functional-primary-normal)',
            color: 'var(--text-button)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--functional-primary-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--functional-primary-normal)')}
        >
          <Download size={16} />
          Export
        </button>
      </div>
    </header>
  )
}