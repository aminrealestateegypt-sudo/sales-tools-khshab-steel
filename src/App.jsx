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
    <div className="min-h-screen bg-[#0d1117]">
      {/* Header */}
      <header className="bg-[#141824] border-b border-[#2d3748] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="gold-gradient w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              A+
            </div>
            <div>
              <p className="font-bold text-white leading-none">A+ Property</p>
              <p className="text-gray-500 text-xs">أدوات المبيعات الاحترافية</p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-amber-400 font-bold text-sm">هدف 2026</p>
            <p className="text-gray-400 text-xs">300,000,000 جنيه</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-[#141824] border-b border-[#2d3748]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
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
      <footer className="border-t border-[#2d3748] text-center py-4 text-gray-600 text-xs mt-8">
        A+ Property — عقارات مميزة في القاهرة الجديدة والعاصمة الإدارية
      </footer>
    </div>
  )
}
