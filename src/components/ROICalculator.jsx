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
  const roi = (totalReturn / purchasePrice) * 100
  const annualROI = roi / holdYears

  const chartData = [
    { name: 'سعر الشراء', value: purchasePrice / 1_000_000, fill: '#E87F7F' },
    { name: 'إيجار', value: totalRent / 1_000_000, fill: '#7FE8A0' },
    { name: `قيمة بعد ${holdYears}س`, value: appreciatedValue / 1_000_000, fill: '#C9A96E' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold" style={{ color: 'var(--cream)' }}>حاسبة العائد الاستثماري</h2>
        <p className="section-label mt-1">احسب العائد على استثمارك العقاري في K36</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-bold mb-3" style={{ color: 'var(--cream)' }}>اختر الوحدة</h3>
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
            <h3 className="font-bold mb-3" style={{ color: 'var(--cream)' }}>طريقة الشراء</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setPayType('cash')}
                className="flex-1 py-2 rounded-lg text-sm font-bold transition-all"
                style={{
                  border: `1.5px solid ${payType === 'cash' ? '#7FE8A0' : 'var(--gold-border)'}`,
                  background: payType === 'cash' ? 'rgba(127,232,160,0.1)' : 'transparent',
                  color: payType === 'cash' ? '#7FE8A0' : 'var(--ink-200)',
                }}
              >كاش — {fmt(unit.cash)} ج</button>
              <button
                onClick={() => setPayType('installment')}
                className="flex-1 py-2 rounded-lg text-sm font-bold transition-all"
                style={{
                  border: `1.5px solid ${payType === 'installment' ? 'var(--gold)' : 'var(--gold-border)'}`,
                  background: payType === 'installment' ? 'var(--gold-subtle)' : 'transparent',
                  color: payType === 'installment' ? 'var(--gold)' : 'var(--ink-200)',
                }}
              >تقسيط — {fmt(unit.q5 * 60)} ج</button>
            </div>
          </div>

          <div className="card space-y-5">
            <Slider
              label="الإيجار الشهري المتوقع"
              value={rentPerMonth}
              min={8000} max={40000} step={500}
              onChange={setRentPerMonth}
              display={fmt(rentPerMonth) + ' ج'}
              hint={['8,000', '40,000']}
            />
            <Slider
              label="مدة الاحتفاظ"
              value={holdYears}
              min={1} max={10}
              onChange={setHoldYears}
              display={holdYears + ' سنوات'}
            />
            <Slider
              label="معدل ارتفاع الأسعار سنوياً"
              value={appreciationPct}
              min={5} max={30}
              onChange={setAppreciationPct}
              display={appreciationPct + '%'}
              hint={['5% (متحفظ)', '30% (تفاؤلي)']}
            />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="card bracket-box" style={{ borderColor: 'var(--gold-border2)', borderWidth: '1.5px', background: 'linear-gradient(135deg, var(--gold-subtle), transparent)' }}>
            <h3 className="font-bold mb-4 text-center" style={{ color: 'var(--cream)' }}>نتائج الاستثمار</h3>
            <div className="space-y-3">
              {[
                { label: 'العائد الإيجاري السنوي', value: fmtPct(grossYield), color: '#7FE8A0' },
                { label: `إجمالي الإيجار (${holdYears} سنوات)`, value: fmt(totalRent) + ' ج', color: '#7FE8A0' },
                { label: `قيمة الوحدة بعد ${holdYears} سنوات`, value: fmt(appreciatedValue) + ' ج', color: 'var(--gold)' },
                { label: 'الربح الرأسمالي', value: fmt(capitalGain) + ' ج', color: 'var(--gold)' },
                { label: 'إجمالي العائد', value: fmt(totalReturn) + ' ج', color: '#93C5FD' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span style={{ color: 'var(--ink-200)' }}>{item.label}</span>
                  <span className="font-bold" style={{ color: item.color }}>{item.value}</span>
                </div>
              ))}
              <div className="pt-3 text-center" style={{ borderTop: '1px solid var(--gold-border)' }}>
                <p className="section-label">العائد الإجمالي على رأس المال</p>
                <p className="text-5xl font-bold mt-2" style={{ color: 'var(--gold)' }}>{fmtPct(roi)}</p>
                <p className="mt-1" style={{ color: 'var(--ink-200)' }}>({fmtPct(annualROI)} سنوياً)</p>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="card">
            <h3 className="font-bold mb-1" style={{ color: 'var(--cream)' }}>مقارنة المبالغ</h3>
            <p className="section-label mb-3">بالمليون جنيه</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={chartData} barSize={40}>
                <XAxis dataKey="name" tick={{ fill: 'var(--ink-200)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'var(--ink-200)', fontSize: 10 }} />
                <Tooltip
                  formatter={(v) => [v.toFixed(2) + 'M', '']}
                  contentStyle={{ background: 'var(--ink-800)', border: '1px solid var(--gold-border)', borderRadius: 8 }}
                  labelStyle={{ color: 'var(--cream)' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pitch Message */}
          <div className="card">
            <h3 className="font-bold mb-2" style={{ color: 'var(--cream)' }}>رسالة للمستثمر</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--cream-muted)' }}>
              وحدة <strong style={{ color: 'var(--gold)' }}>{unit.id}</strong> في K36 — {unit.area}م² بسعر {fmt(unit.cash)} ج كاش.
              الإيجار المتوقع <strong style={{ color: '#7FE8A0' }}>{fmt(rentPerMonth)} ج/شهر</strong> يعني
              عائد إيجاري <strong style={{ color: '#7FE8A0' }}>{fmtPct(grossYield)}</strong> سنوياً.
              بعد {holdYears} سنوات، الوحدة ستصل لـ <strong style={{ color: 'var(--gold)' }}>{fmt(appreciatedValue)} ج</strong>،
              وإجمالي العائد <strong style={{ color: '#93C5FD' }}>{fmtPct(roi)}</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Slider({ label, value, min, max, step = 1, onChange, display, hint }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className="text-sm" style={{ color: 'var(--ink-200)' }}>{label}</label>
        <span className="font-bold text-sm" style={{ color: 'var(--gold)' }}>{display}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step}
        value={value}
        onChange={e => onChange(+e.target.value)}
        className="w-full"
        style={{ accentColor: 'var(--gold)' }}
      />
      {hint && (
        <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--ink-300)' }}>
          <span>{hint[0]}</span><span>{hint[1]}</span>
        </div>
      )}
    </div>
  )
}
