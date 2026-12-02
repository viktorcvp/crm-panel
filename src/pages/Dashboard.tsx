import React, { useState } from 'react'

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
    <div
      className="flex flex-col"
      style={{
        backgroundColor: '#22262A',
        width: 1920,
        height: 1080,
        padding: '64px 128px',
        gap: 64,
        fontFamily: 'var(--font-family)',
      }}
    >
      <div className="flex flex-col items-center gap-4" style={{ width: 1664, height: 216 }}>
        <h1
          style={{
            fontFamily: 'Neue Montreal',
            fontSize: 80,
            lineHeight: '144px',
            letterSpacing: '0.025em',
            textTransform: 'uppercase',
            color: 'var(--orange-100)',
            width: 1529,
            margin: 0,
          }}
        >
          Capturing Documents' Dashboard
        </h1>
        <div className="flex flex-col items-center gap-2">
          {filterChips.map((c) => {
            const isActive = activeFilters.has(c.text)
            return (
              <button
                key={c.text}
                onClick={() => toggleFilter(c.text)}
                style={{
                  fontFamily: 'Neue Montreal',
                  fontSize: 48,
                  lineHeight: '72px',
                  letterSpacing: '0.025em',
                  textTransform: 'uppercase',
                  color: isActive ? '#22262A' : c.color,
                  width: c.text === '+' ? 27 : undefined,
                  background: isActive ? c.color : 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  borderRadius: 8,
                }}
              >
                {c.text}
              </button>
            )
          })}
        </div>
      </div>

      <div
        className="flex flex-col overflow-hidden"
        style={{
          width: 1664,
          height: 1183.29,
          borderRadius: 24,
          border: '8px solid rgba(255,255,255,0.15)',
          backgroundColor: '#161920',
          transform: 'matrix(-1, 0, 0, 1, 0, 0)',
        }}
      >
        <div className="flex items-center justify-between px-8 py-6">
          <div className="flex flex-col gap-1">
            <h2 style={{ fontFamily: 'Neue Montreal', fontSize: 36, color: 'var(--orange-100)', textTransform: 'uppercase' }}>
              Overview
            </h2>
            <p style={{ fontFamily: 'Neue Montreal', fontSize: 20, color: '#8B93A1' }}>
              Documents captured in the last 30 days
            </p>
          </div>
          <div className="flex items-center gap-3">
            {(['Day', 'Week', 'Month'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                style={{
                  fontFamily: 'Neue Montreal',
                  fontSize: 18,
                  textTransform: 'uppercase',
                  color: r === range ? '#22262A' : 'var(--orange-100)',
                  background: r === range ? 'var(--orange-100)' : 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px 16px',
                  borderRadius: 12,
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-end gap-3 px-8 pb-8">
          {currentBarData.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2" style={{ height: 320, justifyContent: 'flex-end' }}>
              <span style={{ fontFamily: 'Neue Montreal', fontSize: 16, color: '#8B93A1' }}>{h}</span>
              <div
                style={{
                  width: '100%',
                  height: `${h}%`,
                  borderRadius: 8,
                  background: i % 2 === 0 ? 'rgba(255,240,209,0.85)' : 'rgba(234,251,212,0.85)',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 self-end" style={{ width: 'calc(100% - 256px)' }}>
        {[
          { label: 'Total Users', value: '24,847', change: '+12.5%', positive: true },
          { label: 'Revenue', value: '$128,450', change: '+8.2%', positive: true },
          { label: 'Orders', value: '3,241', change: '-3.1%', positive: false },
          { label: 'Growth', value: '24.8%', change: '+4.5%', positive: true },
        ].map((s) => (
          <div key={s.label} className="bg-[#1A1D22] rounded-xl p-6 border border-white/5 flex flex-col gap-2">
            <p className="text-sm text-gray-400">{s.label}</p>
            <p className="text-3xl font-bold">{s.value}</p>
            <p className={`text-sm ${s.positive ? 'text-green-400' : 'text-red-400'}`}>{s.change}</p>
          </div>
        ))}
      </div>
    </div>
  )
}