import { useState } from 'react'

const filterChips = [
  { text: 'User Flow', color: 'var(--orange-100)' },
  { text: '+', color: 'var(--neutral-900)' },
  { text: 'Design System', color: 'var(--green-100)' },
  { text: '+', color: 'var(--neutral-900)' },
  { text: 'UI Design', color: 'var(--blue-100)' },
]

const barData = {
  Day: [65, 80, 55, 90, 70, 45, 85, 60, 75, 50],
  Week: [70, 85, 60, 95, 75, 50, 90, 65, 80, 55],
  Month: [80, 90, 70, 100, 85, 60, 95, 75, 85, 65],
}

export default function Dashboard() {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set())
  const [range, setRange] = useState<'Day' | 'Week' | 'Month'>('Month')

  const toggleFilter = (text: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev)
      if (next.has(text)) {
        next.delete(text)
      } else {
        next.add(text)
      }
      return next
    })
  }

  const currentBarData = barData[range]

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#22262A] p-8 md:p-16 gap-16">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 w-full">
        <h1 className="text-4xl md:text-6xl lg:text-[80px] font-semibold tracking-wide uppercase text-[var(--orange-100)] text-center m-0">
          Capturing Documents' Dashboard
        </h1>
        <div className="flex flex-wrap justify-center gap-2">
          {filterChips.map((c) => {
            const isActive = activeFilters.has(c.text)
            return (
              <button
                key={c.text}
                onClick={() => toggleFilter(c.text)}
                className={`text-2xl md:text-4xl uppercase transition-colors rounded-lg px-2 py-1 ${c.text === '+' ? 'w-8' : ''
                  }`}
                style={{
                  color: isActive ? '#22262A' : c.color,
                  background: isActive ? c.color : 'none',
                  fontFamily: 'Neue Montreal, sans-serif',
                }}
              >
                {c.text}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main content panel */}
      <div className="flex flex-col w-full bg-[#161920] rounded-[28px] border-[8px] border-white/15 overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-8 py-6 gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl md:text-4xl text-[var(--orange-100)] uppercase font-semibold" style={{ fontFamily: 'Neue Montreal, sans-serif' }}>
              Overview
            </h2>
            <p className="text-lg md:text-xl text-[#8B93A1]" style={{ fontFamily: 'Neue Montreal, sans-serif' }}>
              Documents captured in the last 30 days
            </p>
          </div>
          <div className="flex items-center gap-3">
            {(['Day', 'Week', 'Month'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`text-sm md:text-lg uppercase transition-colors rounded-xl px-4 py-2 ${r === range ? 'bg-[var(--orange-100)] text-[#22262A]' : 'text-[var(--orange-100)]'
                  }`}
                style={{ fontFamily: 'Neue Montreal, sans-serif' }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-end gap-2 md:gap-3 px-4 md:px-8 pb-8 pt-8 min-h-[300px]">
          {currentBarData.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 justify-end h-[320px]">
              <span className="text-sm md:text-base text-[#8B93A1]" style={{ fontFamily: 'Neue Montreal, sans-serif' }}>{h}</span>
              <div
                className="w-full rounded-lg"
                style={{
                  height: `${h}%`,
                  background: i % 2 === 0 ? 'rgba(255,240,209,0.85)' : 'rgba(234,251,212,0.85)',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full self-end">
        {[
          { label: 'Total Users', value: '24,847', change: '+12.5%', positive: true },
          { label: 'Revenue', value: '$128,450', change: '+8.2%', positive: true },
          { label: 'Orders', value: '3,241', change: '-3.1%', positive: false },
          { label: 'Growth', value: '24.8%', change: '+4.5%', positive: true },
        ].map((s) => (
          <div key={s.label} className="bg-[#1A1D22] rounded-xl p-6 border border-white/5 flex flex-col gap-2">
            <p className="text-sm text-gray-400">{s.label}</p>
            <p className="text-3xl font-bold text-white">{s.value}</p>
            <p className={`text-sm ${s.positive ? 'text-green-400' : 'text-red-400'}`}>{s.change}</p>
          </div>
        ))}
      </div>
    </div>
  )
}