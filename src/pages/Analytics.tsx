import React from 'react'
import { Eye, MousePointerClick, CirclePercent, AlertTriangle } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const stats = [
  { label: 'Просмотры', value: '1.2M', change: '+18.4%', positive: true, icon: Eye, color: 'var(--functional-primary-normal)' },
  { label: 'Клики', value: '48.2K', change: '+6.2%', positive: true, icon: MousePointerClick, color: 'var(--functional-success-normal)' },
  { label: 'CTR', value: '4.1%', change: '+0.8%', positive: true, icon: CirclePercent, color: 'var(--functional-warning-normal)' },
  { label: 'Отказы', value: '32.7%', change: '-4.1%', positive: false, icon: AlertTriangle, color: 'var(--functional-danger-normal)' },
]

const chartData = [
  { name: 'Пн', views: 4200, clicks: 320 },
  { name: 'Вт', views: 3800, clicks: 280 },
  { name: 'Ср', views: 5100, clicks: 410 },
  { name: 'Чт', views: 4600, clicks: 370 },
  { name: 'Пт', views: 6200, clicks: 520 },
  { name: 'Сб', views: 7100, clicks: 610 },
  { name: 'Вс', views: 5800, clicks: 480 },
]

export default function Analytics() {
  return (
    <div className="p-8 flex flex-col gap-8" style={{ backgroundColor: 'var(--neutral-100)' }}>
      <div>
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text-heading)' }}>Analytics</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-disabled)' }}>Детальная аналитика по трафику</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="rounded-2xl p-6 border flex flex-col gap-4" style={{ backgroundColor: 'var(--neutral-100)', borderColor: 'var(--neutral-200)' }}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white">
                  <Icon size={20} style={{ color: s.color }} />
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold" style={{ color: 'var(--text-heading)' }}>{s.value}</p>
                <p className={`text-sm mt-1 font-medium`} style={{ color: s.positive ? 'var(--functional-success-normal)' : 'var(--functional-danger-normal)' }}>
                  {s.change}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="rounded-2xl p-6 border" style={{ backgroundColor: 'var(--neutral-100)', borderColor: 'var(--neutral-200)' }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold" style={{ color: 'var(--text-heading)' }}>Трафик и конверсия</h2>
            <p className="text-sm" style={{ color: 'var(--text-disabled)' }}>Просмотры и клики по дням недели</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--functional-primary-normal)' }} />Просмотры</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--functional-success-normal)' }} />Клики</span>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--neutral-300)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-disabled)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-disabled)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid var(--neutral-300)' }} />
              <Legend />
              <Line type="monotone" dataKey="views" stroke="var(--functional-primary-normal)" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="clicks" stroke="var(--functional-success-normal)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}