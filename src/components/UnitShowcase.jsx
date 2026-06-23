import React, { useState } from 'react'
import { K36_UNITS } from '../data'

const fmt = (n) => new Intl.NumberFormat('ar-EG').format(n)

const STATUS_STYLE = {
  'متاحة':  { bg: 'rgba(127,232,160,0.12)', border: 'rgba(127,232,160,0.4)', color: '#7FE8A0' },
  'محجوزة': { bg: 'var(--gold-subtle)',     border: 'var(--gold-border2)',   color: 'var(--gold)' },
  'مباعة':  { bg: 'rgba(232,127,127,0.12)', border: 'rgba(232,127,127,0.4)', color: '#E87F7F' },
}

export default function UnitShowcase() {
  const [filter, setFilter] = useState('الكل')
  const [selected, setSelected] = useState(null)

  const floors = ['الكل', 'أرضي', 'الأول', 'الثاني', 'الثالث', 'روف']
  const units = filter === 'الكل' ? K36_UNITS : K36_UNITS.filter(u => u.floor === filter)
  const total = K36_UNITS.reduce((s, u) => s + u.cash, 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold" style={{ color: 'var(--cream)' }}>مشروع K36</h2>
        <p className="section-label mt-1">بيت الوطن — الحي الرابع — التجمع الخامس</p>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { val: K36_UNITS.length, label: 'إجمالي الوحدات', color: 'var(--gold)' },
          { val: K36_UNITS.filter(u => u.status === 'متاحة').length, label: 'وحدات متاحة', color: '#7FE8A0' },
          { val: (total / 1_000_000).toFixed(1) + 'M', label: 'إجمالي القيمة (ج)', color: '#93C5FD' },
        ].map(s => (
          <div key={s.label} className="card bracket-box text-center">
            <p className="text-3xl font-bold" style={{ color: s.color }}>{s.val}</p>
            <p className="section-label mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {floors.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === f ? 'tab-active' : 'tab-inactive'
            }`}
            style={filter !== f ? { border: '1px solid var(--gold-border)' } : {}}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {units.map(unit => {
          const ss = STATUS_STYLE[unit.status] || STATUS_STYLE['متاحة']
          const isSelected = selected?.id === unit.id
          return (
            <div
              key={unit.id}
              onClick={() => setSelected(isSelected ? null : unit)}
              className="card cursor-pointer bracket-box transition-all"
              style={{
                borderColor: isSelected ? 'var(--gold)' : 'var(--gold-border)',
                borderWidth: isSelected ? '1px' : '1px',
              }}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-bold text-lg" style={{ color: 'var(--cream)' }}>وحدة {unit.id}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--ink-200)' }}>{unit.floor}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full" style={{ background: ss.bg, border: `1px solid ${ss.border}`, color: ss.color }}>
                  {unit.status}
                </span>
              </div>

              <div className="space-y-2">
                <Row label="المساحة" value={`${unit.area} م²`} valueColor="var(--cream)" />
                {unit.extra !== '—' && <Row label="إضافات" value={unit.extra} valueColor="var(--gold)" />}
                <Row label="كاش" value={fmt(unit.cash) + ' ج'} valueColor="#7FE8A0" />
                <Row label="قسط/5 سنوات" value={fmt(unit.q5) + ' ج/شهر'} valueColor="#93C5FD" />
              </div>

              {isSelected && (
                <div className="mt-4 pt-4 space-y-2" style={{ borderTop: '1px solid var(--gold-border)' }}>
                  <Row label="قسط/4 سنوات" value={fmt(unit.q4) + ' ج/شهر'} valueColor="#D8B4FE" />
                  <Row label="سعر/م² كاش" value="24,000 ج" valueColor="var(--cream)" />
                  <Row label="سعر/م² تقسيط" value="27,000–28,000 ج" valueColor="var(--cream)" />
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'var(--ink-200)' }}>نظام الدفع</span>
                    <span className="text-xs" style={{ color: 'var(--gold)' }}>2% حجز — 23% تعاقد — 60% أقساط — 15% استلام</span>
                  </div>
                  <button className="btn-gold w-full mt-2 text-sm py-2">
                    إرسال العرض للعميل
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Project Info */}
      <div className="card">
        <h3 className="font-bold mb-1" style={{ color: 'var(--cream)' }}>معلومات المشروع</h3>
        <p className="section-label mb-4">K36 — MIS Development</p>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <Row label="المطور" value="MIS Development" valueColor="var(--cream)" />
            <Row label="الموقع" value="بيت الوطن — التجمع الخامس" valueColor="var(--cream)" />
            <Row label="عدد الأدوار" value="أرضي + 3 أدوار + روف" valueColor="var(--cream)" />
            <Row label="التسليم" value="24 شهر (البناء جاري)" valueColor="var(--gold)" />
          </div>
          <div className="space-y-2">
            <Row label="المساحات" value="124 – 192 م²" valueColor="var(--cream)" />
            <Row label="المميزات" value="باركينج + حديقة/روف" valueColor="var(--cream)" />
            <Row label="سعر م² كاش" value="24,000 ج" valueColor="#7FE8A0" />
            <Row label="أقل قسط شهري" value="41,850 ج" valueColor="#93C5FD" />
          </div>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value, valueColor }) {
  return (
    <div className="flex justify-between text-sm">
      <span style={{ color: 'var(--ink-200)' }}>{label}</span>
      <span className="font-medium" style={{ color: valueColor }}>{value}</span>
    </div>
  )
}
