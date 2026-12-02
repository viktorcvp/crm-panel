import React from 'react'
import { Settings as SettingsIcon, Bell, Shield, Database, Globe, Save } from 'lucide-react'

const settingsSections = [
  { title: 'Уведомления', icon: Bell, description: 'Настройте способ получения уведомлений' },
  { title: 'Безопасность', icon: Shield, description: 'Управление паролем и сессиями' },
  { title: 'Данные', icon: Database, description: 'Экспорт и очистка данных' },
  { title: 'Локализация', icon: Globe, description: 'Язык и регион интерфейса' },
]

export default function Settings() {
  return (
    <div className="p-8 flex flex-col gap-8" style={{ backgroundColor: 'var(--neutral-100)' }}>
      <div>
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text-heading)' }}>Settings</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-disabled)' }}>Настройка панели управления</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {settingsSections.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.title} className="rounded-2xl p-6 border flex flex-col gap-4" style={{ backgroundColor: 'var(--neutral-100)', borderColor: 'var(--neutral-200)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--functional-primary-selected)', color: 'var(--functional-primary-normal)' }}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold" style={{ color: 'var(--text-heading)' }}>{s.title}</h3>
                  <p className="text-xs" style={{ color: 'var(--text-disabled)' }}>{s.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-end pt-2 border-t" style={{ borderColor: 'var(--neutral-200)' }}>
                <button className="text-sm font-medium transition-colors" style={{ color: 'var(--functional-primary-normal)' }}>
                  Настроить →
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="rounded-2xl p-6 border" style={{ backgroundColor: 'var(--neutral-100)', borderColor: 'var(--neutral-200)' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold" style={{ color: 'var(--text-heading)' }}>Сохранить изменения</h3>
            <p className="text-xs" style={{ color: 'var(--text-disabled)' }}>Применить все настройки</p>
          </div>
        </div>
        <button className="text-sm px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 border-0 cursor-pointer" style={{ backgroundColor: 'var(--functional-primary-normal)', color: 'var(--text-button)' }} onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--functional-primary-hover)')} onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--functional-primary-normal)')}>
          <Save size={16} />
          Сохранить
        </button>
      </div>
    </div>
  )
}