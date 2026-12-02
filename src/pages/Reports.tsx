import React from 'react'
import { Download, FileText, CheckCircle, Clock, XCircle } from 'lucide-react'

interface Report {
  id: number
  name: string
  date: string
  status: 'Готов' | 'Обрабатывается' | 'Отменен'
  size: string
}

const reports: Report[] = [
  { id: 1, name: 'Ежемесячный отчет по продажам', date: '2026-11-01', status: 'Готов', size: '2.4 MB' },
  { id: 2, name: 'Аналитика пользователей', date: '2026-11-03', status: 'Готов', size: '1.8 MB' },
  { id: 3, name: 'Отчет по конверсии', date: '2026-11-05', status: 'Обрабатывается', size: '—' },
  { id: 4, name: 'Финансовый отчет', date: '2026-11-07', status: 'Готов', size: '3.1 MB' },
  { id: 5, name: 'Инвентаризация', date: '2026-11-09', status: 'Отменен', size: '—' },
  { id: 6, name: 'Сводка по маркетингу', date: '2026-11-11', status: 'Готов', size: '1.2 MB' },
]

const statusConfig: Record<Report['status'], { icon: typeof CheckCircle; color: string; bg: string }> = {
  'Готов': { icon: CheckCircle, color: 'var(--functional-success-normal)', bg: 'var(--functional-success-selected)' },
  'Обрабатывается': { icon: Clock, color: 'var(--functional-warning-normal)', bg: 'var(--functional-warning-selected)' },
  'Отменен': { icon: XCircle, color: 'var(--functional-danger-normal)', bg: 'var(--functional-danger-selected)' },
}

export default function Reports() {
  return (
    <div className="p-8 flex flex-col gap-8" style={{ backgroundColor: 'var(--neutral-100)' }}>
      <div>
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text-heading)' }}>Reports</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-disabled)' }}>История сгенерированных отчетов</p>
      </div>

      <div className="rounded-2xl border overflow-hidden" style={{ backgroundColor: 'var(--neutral-100)', borderColor: 'var(--neutral-200)' }}>
        <table className="w-full text-left">
          <thead style={{ backgroundColor: 'var(--neutral-200)' }}>
            <tr>
              <th className="px-6 py-4 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>#</th>
              <th className="px-6 py-4 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Название</th>
              <th className="px-6 py-4 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Дата</th>
              <th className="px-6 py-4 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Статус</th>
              <th className="px-6 py-4 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Размер файла</th>
              <th className="px-6 py-4 text-sm font-medium text-right" style={{ color: 'var(--text-secondary)' }}>Действия</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => {
              const cfg = statusConfig[r.status]
              const StatusIcon = cfg.icon
              return (
                <tr key={r.id} className="border-t transition-colors hover:bg-black/5" style={{ borderColor: 'var(--neutral-200)' }}>
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{r.id}</td>
                  <td className="px-6 py-4 text-sm font-medium flex items-center gap-2" style={{ color: 'var(--text-heading)' }}>
                    <FileText size={16} style={{ color: 'var(--functional-primary-normal)' }} />
                    {r.name}
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{r.date}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: cfg.bg, color: cfg.color }}>
                      <StatusIcon size={14} />
                      {r.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{r.size}</td>
                  <td className="px-6 py-4 text-sm text-right">
                    <button
                      disabled={r.status !== 'Готов'}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        r.status === 'Готов' ? 'cursor-pointer' : 'cursor-not-allowed'
                      }`}
                      style={
                        r.status === 'Готов'
                          ? { backgroundColor: 'var(--functional-primary-normal)', color: 'var(--text-button)' }
                          : { backgroundColor: 'var(--neutral-300)', color: 'var(--text-disabled)' }
                      }
                      onMouseEnter={(e) => { if (r.status === 'Готов') e.currentTarget.style.backgroundColor = 'var(--functional-primary-hover)' }}
                      onMouseLeave={(e) => { if (r.status === 'Готов') e.currentTarget.style.backgroundColor = 'var(--functional-primary-normal)' }}
                    >
                      <Download size={14} />
                      Скачать
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}