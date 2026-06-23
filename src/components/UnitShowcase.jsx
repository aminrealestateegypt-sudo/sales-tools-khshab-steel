import React, { useState } from 'react'
import { K36_UNITS } from '../data'

const fmt = (n) => new Intl.NumberFormat('ar-EG').format(n)

const statusColor = {
  'متاحة':  'bg-green-500/20 text-green-400 border-green-500/30',
  'محجوزة': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'مباعة':  'bg-red-500/20 text-red-400 border-red-500/30',
}

export default function UnitShowcase() {
  const [filter, setFilter] = useState('الكل')
  const [selected, setSelected] = useState(null)

  const floors = ['الكل', 'أرضي', 'الأول', 'الثاني', 'الثالث', 'روف']
  const units = filter === 'الكل' ? K36_UNITS : K36_UNITS.filter(u => u.floor === filter)

  const total = K36_UNITS.reduce((s, u) => s + u.cash, 0)
  const available = K36_UNITS.filter(u => u.status === 'متاحة').reduce((s, u) => s + u.cash, 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">مشروع K36 — بيت الوطن</h2>
        <p className="text-gray-400 text-sm">الحي الرابع، التجمع الخامس — 5 دقائق من نادي الأهلي</p>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-3xl font-bold text-amber-400">{K36_UNITS.length}</p>
          <p className="text-gray-400 text-sm mt-1">إجمالي الوحدات</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-green-400">{K36_UNITS.filter(u => u.status === 'متاحة').length}</p>
          <p className="text-gray-400 text-sm mt-1">وحدات متاحة</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-blue-400">{(total / 1_000_000).toFixed(1)}M</p>
          <p className="text-gray-400 text-sm mt-1">إجمالي القيمة (ج)</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {floors.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === f ? 'tab-active' : 'tab-inactive border border-[#2d3748]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {units.map(unit => (
          <div
            key={unit.id}
            onClick={() => setSelected(selected?.id === unit.id ? null : unit)}
            className={`card cursor-pointer transition-all border ${
              selected?.id === unit.id ? 'border-amber-500' : 'border-[#2d3748] hover:border-amber-500/50'
            }`}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-bold text-white text-lg">وحدة {unit.id}</p>
                <p className="text-gray-400 text-sm">{unit.floor}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full border ${statusColor[unit.status]}`}>
                {unit.status}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">المساحة</span>
                <span className="text-white font-medium">{unit.area} م²</span>
              </div>
              {unit.extra !== '—' && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">إضافات</span>
                  <span className="text-amber-400 font-medium text-xs">{unit.extra}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">كاش</span>
                <span className="text-green-400 font-bold">{fmt(unit.cash)} ج</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">قسط/5 سنوات</span>
                <span className="text-blue-400 font-bold">{fmt(unit.q5)} ج/شهر</span>
              </div>
            </div>

            {selected?.id === unit.id && (
              <div className="mt-4 pt-4 border-t border-[#2d3748] space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">قسط/4 سنوات</span>
                  <span className="text-purple-400 font-bold">{fmt(unit.q4)} ج/شهر</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">سعر/م² كاش</span>
                  <span className="text-white">24,000 ج</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">سعر/م² تقسيط</span>
                  <span className="text-white">27,000–28,000 ج</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">نظام الدفع</span>
                  <span className="text-amber-400 text-xs">2% حجز — 23% تعاقد — 60% أقساط — 15% استلام</span>
                </div>
                <button className="btn-gold w-full mt-2 text-sm py-2">
                  إرسال العرض للعميل
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Floor Plan Legend */}
      <div className="card">
        <h3 className="font-bold text-white mb-3">معلومات المشروع</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex justify-between"><span className="text-gray-400">المطور</span><span className="text-white">MIS Development</span></div>
            <div className="flex justify-between"><span className="text-gray-400">الموقع</span><span className="text-white">بيت الوطن — التجمع الخامس</span></div>
            <div className="flex justify-between"><span className="text-gray-400">عدد الأدوار</span><span className="text-white">أرضي + 3 أدوار + روف</span></div>
            <div className="flex justify-between"><span className="text-gray-400">التسليم</span><span className="text-amber-400">24 شهر (البناء جاري)</span></div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between"><span className="text-gray-400">المساحات</span><span className="text-white">124 – 192 م²</span></div>
            <div className="flex justify-between"><span className="text-gray-400">المميزات</span><span className="text-white">باركينج + حديقة/روف</span></div>
            <div className="flex justify-between"><span className="text-gray-400">سعر م² كاش</span><span className="text-green-400">24,000 ج</span></div>
            <div className="flex justify-between"><span className="text-gray-400">أقل قسط شهري</span><span className="text-blue-400">41,850 ج</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
