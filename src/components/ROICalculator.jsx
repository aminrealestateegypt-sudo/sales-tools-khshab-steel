import React, { useState } from 'react'
import { K36_UNITS } from '../data'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const fmt = (n) => new Intl.NumberFormat('ar-EG').format(Math.round(n))
const fmtPct = (n) => n.toFixed(1) + '%'

export default function ROICalculator() {
  const [selectedUnit, setSelectedUnit] = useState(K36_UNITS[0].id)
  const [rentPerMonth, setRentPerMonth] = useState(15000)
  const [holdYears, setHoldYears] = useState(5)
  const [appreciationPct, setAppreciationPct] = useState(15)
  const [payType, setPayType] = useState('installment')

  const unit = K36_UNITS.find(u => u.id === selectedUnit)
  const purchasePrice = payType === 'cash' ? unit.cash : unit.q5 * 12 * 5

  const annualRent = rentPerMonth * 12
  const grossYield = (annualRent / unit.cash) * 100
  const totalRent = annualRent * holdYears
  const appreciatedValue = unit.cash * Math.pow(1 + appreciationPct / 100, holdYears)
  const capitalGain = appreciatedValue - purchasePrice
  const totalReturn = totalRent + capitalGain
  const roi = ((totalReturn / purchasePrice) * 100)
  const annualROI = roi / holdYears

  const chartData = [
    { name: 'الشراء', value: purchasePrice / 1_000_000, fill: '#dc2626' },
    { name: 'إيجار', value: totalRent / 1_000_000, fill: '#10b981' },
    { name: 'قيمة بعد ' + holdYears + 'س', value: appreciatedValue / 1_000_000, fill: '#d97706' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">حاسبة العائد الاستثماري</h2>
        <p className="text-gray-400 text-sm">احسب العائد على استثمارك العقاري في K36</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-bold text-white mb-3">اختر الوحدة</h3>
            <select
              value={selectedUnit}
              onChange={e => setSelectedUnit(e.target.value)}
              className="input"
            >
              {K36_UNITS.filter(u => u.status === 'متاحة').map(u => (
                <option key={u.id} value={u.id}>
                  وحدة {u.id} — {u.area}م² {u.extra !== '—' ? `(${u.extra})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <h3 className="font-bold text-white mb-3">طريقة الشراء</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setPayType('cash')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold border-2 transition-all ${payType === 'cash' ? 'border-green-500 bg-green-500/20 text-green-400' : 'border-[#2d3748] text-gray-400'}`}
              >كاش — {fmt(unit.cash)} ج</button>
              <button
                onClick={() => setPayType('installment')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold border-2 transition-all ${payType === 'installment' ? 'border-amber-500 bg-amber-500/20 text-amber-400' : 'border-[#2d3748] text-gray-400'}`}
              >تقسيط — {fmt(unit.q5 * 60)} ج</button>
            </div>
          </div>

          <div className="card space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-400 text-sm">الإيجار الشهري المتوقع</label>
                <span className="text-amber-400 font-bold">{fmt(rentPerMonth)} ج</span>
              </div>
              <input
                type="range" min="8000" max="40000" step="500"
                value={rentPerMonth}
                onChange={e => setRentPerMonth(+e.target.value)}
                className="w-full accent-amber-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>8,000</span><span>40,000</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-400 text-sm">مدة الاحتفاظ</label>
                <span className="text-amber-400 font-bold">{holdYears} سنوات</span>
              </div>
              <input
                type="range" min="1" max="10"
                value={holdYears}
                onChange={e => setHoldYears(+e.target.value)}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-400 text-sm">معدل ارتفاع الأسعار سنوياً</label>
                <span className="text-amber-400 font-bold">{appreciationPct}%</span>
              </div>
              <input
                type="range" min="5" max="30"
                value={appreciationPct}
                onChange={e => setAppreciationPct(+e.target.value)}
                className="w-full accent-amber-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>5% (متحفظ)</span><span>30% (تفاؤلي)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="card border-2 border-amber-500/40 bg-gradient-to-br from-amber-600/10 to-transparent">
            <h3 className="font-bold text-white mb-4 text-center">نتائج الاستثمار</h3>
            <div className="space-y-3">
              {[
                { label: 'العائد الإيجاري السنوي', value: fmtPct(grossYield), color: 'text-green-400' },
                { label: `إجمالي الإيجار (${holdYears} سنوات)`, value: fmt(totalRent) + ' ج', color: 'text-green-400' },
                { label: `قيمة الوحدة بعد ${holdYears} سنوات`, value: fmt(appreciatedValue) + ' ج', color: 'text-amber-400' },
                { label: 'الربح الرأسمالي', value: fmt(capitalGain) + ' ج', color: 'text-amber-400' },
                { label: 'إجمالي العائد', value: fmt(totalReturn) + ' ج', color: 'text-blue-400' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-gray-400">{item.label}</span>
                  <span className={`font-bold ${item.color}`}>{item.value}</span>
                </div>
              ))}
              <div className="border-t border-[#2d3748] pt-3 text-center">
                <p className="text-gray-400 text-sm">العائد الإجمالي على رأس المال</p>
                <p className="text-5xl font-bold text-amber-400 mt-1">{fmtPct(roi)}</p>
                <p className="text-gray-400 text-sm">({fmtPct(annualROI)} سنوياً)</p>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="card">
            <h3 className="font-bold text-white mb-3 text-sm">مقارنة المبالغ (مليون ج)</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={chartData} barSize={40}>
                <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <Tooltip
                  formatter={(v) => [v.toFixed(2) + 'M', '']}
                  contentStyle={{ background: '#1e2433', border: '1px solid #2d3748', borderRadius: 8 }}
                  labelStyle={{ color: '#f3f4f6' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pitch Message */}
          <div className="card">
            <h3 className="font-bold text-white mb-2 text-sm">رسالة للمستثمر</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              وحدة <strong className="text-amber-400">{unit.id}</strong> في K36 — {unit.area}م² بسعر {fmt(unit.cash)} ج كاش.
              الإيجار المتوقع <strong className="text-green-400">{fmt(rentPerMonth)} ج/شهر</strong> يعني
              عائد إيجاري <strong className="text-green-400">{fmtPct(grossYield)}</strong> سنوياً.
              بعد {holdYears} سنوات، الوحدة ستصل لـ <strong className="text-amber-400">{fmt(appreciatedValue)} ج</strong>،
              وإجمالي العائد <strong className="text-blue-400">{fmtPct(roi)}</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
