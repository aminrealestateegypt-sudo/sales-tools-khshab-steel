import React, { useState } from 'react'
import Dashboard from './components/Dashboard'
import UnitShowcase from './components/UnitShowcase'
import InstallmentCalc from './components/InstallmentCalc'
import ROICalculator from './components/ROICalculator'
import GrowthPlan from './components/GrowthPlan'

const TABS = [
  { id: 'dashboard',    label: 'لوحة القيادة',        icon: '📊' },
  { id: 'units',        label: 'وحدات K36',             icon: '🏗️' },
  { id: 'installment',  label: 'حاسبة الأقساط',        icon: '🏠' },
  { id: 'roi',          label: 'حاسبة الاستثمار',       icon: '💼' },
  { id: 'growth',       label: 'خطة التوسع',            icon: '🚀' },
]

export default function App() {
  const [tab, setTab] = useState('dashboard')

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--ink-950)' }}>
      {/* Header */}
      <header className="sticky top-0 z-50" style={{ backgroundColor: 'var(--ink-900)', borderBottom: '1px solid var(--gold-border)' }}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="gold-gradient w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg bracket-box" style={{ color: 'var(--ink-950)' }}>
              A+
            </div>
            <div>
              <p className="font-bold leading-none" style={{ color: 'var(--cream)', fontSize: '15px' }}>A+ Property</p>
              <p className="section-label mt-0.5">أدوات المبيعات الاحترافية</p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <p className="font-bold text-sm" style={{ color: 'var(--gold)' }}>هدف 2026</p>
            <p className="text-xs" style={{ color: 'var(--ink-200)' }}>300,000,000 جنيه</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav style={{ backgroundColor: 'var(--ink-900)', borderBottom: '1px solid var(--gold-border)' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2" style={{ scrollbarWidth: 'none' }}>
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium whitespace-nowrap transition-all ${
                  tab === t.id ? 'tab-active' : 'tab-inactive'
                }`}
              >
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {tab === 'dashboard'   && <Dashboard />}
        {tab === 'units'       && <UnitShowcase />}
        {tab === 'installment' && <InstallmentCalc />}
        {tab === 'roi'         && <ROICalculator />}
        {tab === 'growth'      && <GrowthPlan />}
      </main>

      {/* Footer */}
      <footer className="text-center py-4 mt-8 section-label" style={{ borderTop: '1px solid var(--gold-border)' }}>
        A+ Property — عقارات مميزة في القاهرة الجديدة والعاصمة الإدارية
      </footer>
    </div>
  )
}
