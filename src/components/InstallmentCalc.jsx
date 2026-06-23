import React, { useState } from 'react'
import { K36_UNITS } from '../data'

const fmt = (n) => new Intl.NumberFormat('ar-EG').format(Math.round(n))

export default function InstallmentCalc() {
  const [selectedUnit, setSelectedUnit] = useState(K36_UNITS[0].id)
  const [years, setYears] = useState(5)
  const [payType, setPayType] = useState('installment')
  const [copied, setCopied] = useState(false)

  const unit = K36_UNITS.find(u => u.id === selectedUnit)
  const totalInstallmentPrice = unit.q5 * 12 * 5
  const booking = totalInstallmentPrice * 0.02
  const contract = totalInstallmentPrice * 0.23
  const installmentTotal = totalInstallmentPrice * 0.60
  const delivery = totalInstallmentPrice * 0.15
  const monthly = years === 5 ? unit.q5 : unit.q4
  const saving = totalInstallmentPrice - unit.cash

  const handleCopy = () => {
    const text = `السلام عليكم،\nبناءً على اهتمامك بمشروع K36 في بيت الوطن، إليك تفاصيل وحدة ${unit.id}:\n• المساحة: ${unit.area} م²${unit.extra !== '—' ? ` + ${unit.extra}` : ''}\n• ${payType === 'installment' ? `القسط الشهري: ${fmt(monthly)} ج × ${years * 12} شهر` : `السعر كاش: ${fmt(unit.cash)} ج`}\n• تسليم 24 شهر\nالموقع: بيت الوطن، التجمع الخامس — A+ Property`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold" style={{ color: 'var(--cream)' }}>حاسبة الأقساط</h2>
        <p className="section-label mt-1">احسب قسطك الشهري لأي وحدة في K36</p>
      </div>

      {/* Unit Selector */}
      <div className="card">
        <h3 className="font-bold mb-3" style={{ color: 'var(--cream)' }}>اختر الوحدة</h3>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
          {K36_UNITS.map(u => {
            const active = selectedUnit === u.id
            const disabled = u.status !== 'متاحة'
            return (
              <button
                key={u.id}
                onClick={() => !disabled && setSelectedUnit(u.id)}
                disabled={disabled}
                className="p-2 rounded-lg text-sm transition-all"
                style={{
                  border: active ? '1px solid var(--gold)' : '1px solid var(--gold-border)',
                  background: active ? 'var(--gold-subtle)' : disabled ? 'var(--ink-700)' : 'transparent',
                  color: active ? 'var(--gold)' : disabled ? 'var(--ink-400)' : 'var(--cream-muted)',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  opacity: disabled ? 0.5 : 1,
                }}
              >
                <p className="font-bold">{u.id}</p>
                <p className="text-xs">{u.area}م²</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Payment Type */}
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { type: 'installment', label: 'تقسيط', sub: 'نظام الأقساط المريح', borderColor: 'var(--gold)', subColor: 'var(--ink-200)' },
          { type: 'cash', label: 'كاش', sub: `توفير ${fmt(saving)} ج`, borderColor: '#7FE8A0', subColor: '#7FE8A0' },
        ].map(opt => {
          const active = payType === opt.type
          return (
            <div
              key={opt.type}
              onClick={() => setPayType(opt.type)}
              className="card cursor-pointer transition-all"
              style={{ borderColor: active ? opt.borderColor : 'var(--gold-border)', borderWidth: active ? '1.5px' : '1px' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ border: `2px solid ${active ? opt.borderColor : 'var(--ink-400)'}` }}>
                  {active && <div className="w-2.5 h-2.5 rounded-full" style={{ background: opt.borderColor }} />}
                </div>
                <div>
                  <p className="font-bold" style={{ color: 'var(--cream)' }}>{opt.label}</p>
                  <p className="text-xs" style={{ color: opt.subColor }}>{opt.sub}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Years Selector */}
      {payType === 'installment' && (
        <div className="card">
          <h3 className="font-bold mb-3" style={{ color: 'var(--cream)' }}>مدة السداد</h3>
          <div className="flex gap-3">
            {[4, 5].map(y => (
              <button
                key={y}
                onClick={() => setYears(y)}
                className="flex-1 py-3 rounded-lg font-bold text-lg transition-all"
                style={{
                  border: `1.5px solid ${years === y ? 'var(--gold)' : 'var(--gold-border)'}`,
                  background: years === y ? 'var(--gold-subtle)' : 'transparent',
                  color: years === y ? 'var(--gold)' : 'var(--ink-200)',
                }}
              >
                {y} سنوات
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Result Card */}
      <div className="card bracket-box" style={{ borderColor: 'var(--gold-border2)', borderWidth: '1.5px', background: 'linear-gradient(135deg, var(--gold-subtle), transparent)' }}>
        <div className="text-center mb-5">
          <p className="section-label">وحدة {unit.id} — {unit.area}م² {unit.extra !== '—' ? `+ ${unit.extra}` : ''}</p>
          {payType === 'installment' ? (
            <>
              <p className="text-5xl font-bold mt-3" style={{ color: 'var(--gold)' }}>{fmt(monthly)}</p>
              <p className="mt-1" style={{ color: 'var(--ink-200)' }}>جنيه / شهر × {years * 12} شهراً</p>
            </>
          ) : (
            <>
              <p className="text-5xl font-bold mt-3" style={{ color: '#7FE8A0' }}>{fmt(unit.cash)}</p>
              <p className="mt-1" style={{ color: 'var(--ink-200)' }}>جنيه — دفع كاش</p>
            </>
          )}
        </div>

        {payType === 'installment' && (
          <div className="space-y-3 pt-4" style={{ borderTop: '1px solid var(--gold-border)' }}>
            <p className="section-label">جدول الدفعات</p>
            <div className="space-y-2">
              {[
                { label: 'حجز (2%)', value: booking, color: 'var(--gold)' },
                { label: 'تعاقد (23%)', value: contract, color: '#93C5FD' },
                { label: `أقساط شهرية (60%) — ${years}س`, value: installmentTotal, color: '#7FE8A0' },
                { label: 'استلام (15%)', value: delivery, color: '#D8B4FE' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span style={{ color: 'var(--ink-200)' }}>{item.label}</span>
                  <span className="font-bold" style={{ color: item.color }}>{fmt(item.value)} ج</span>
                </div>
              ))}
              <div className="flex justify-between text-sm pt-2" style={{ borderTop: '1px solid var(--gold-border)' }}>
                <span className="font-bold" style={{ color: 'var(--cream-muted)' }}>الإجمالي</span>
                <span className="font-bold" style={{ color: 'var(--cream)' }}>{fmt(totalInstallmentPrice)} ج</span>
              </div>
            </div>
          </div>
        )}

        {payType === 'cash' && (
          <div className="text-center pt-4" style={{ borderTop: '1px solid var(--gold-border)' }}>
            <p className="font-bold" style={{ color: '#7FE8A0' }}>توفير {fmt(saving)} ج مقارنة بالتقسيط</p>
            <p className="section-label mt-1">سعر م² = 24,000 ج فقط</p>
          </div>
        )}
      </div>

      {/* WhatsApp Template */}
      <div className="card">
        <h3 className="font-bold mb-3" style={{ color: 'var(--cream)' }}>رسالة واتساب</h3>
        <p className="section-label mb-3">جاهزة للإرسال — نسخة بنقرة واحدة</p>
        <div className="rounded-lg p-4 text-sm leading-relaxed" style={{ background: 'var(--ink-900)', color: 'var(--cream-muted)', border: '1px solid var(--gold-border)' }} dir="rtl">
          <p>السلام عليكم،</p>
          <p className="mt-2">بناءً على اهتمامك بمشروع K36 في بيت الوطن، إليك تفاصيل <strong style={{ color: 'var(--gold)' }}>وحدة {unit.id}</strong>:</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>المساحة: {unit.area} م² {unit.extra !== '—' ? `+ ${unit.extra}` : ''}</li>
            {payType === 'installment'
              ? <li>القسط الشهري: <strong style={{ color: 'var(--gold)' }}>{fmt(monthly)} ج</strong> × {years * 12} شهر</li>
              : <li>السعر النهائي كاش: <strong style={{ color: '#7FE8A0' }}>{fmt(unit.cash)} ج</strong></li>
            }
            <li>تسليم خلال 24 شهر (البناء جاري)</li>
          </ul>
          <p className="mt-2">الموقع: الحي الرابع، بيت الوطن — 5 دقائق من نادي الأهلي</p>
          <p className="mt-2">A+ Property</p>
        </div>
        <button onClick={handleCopy} className="btn-gold w-full mt-3">
          {copied ? 'تم النسخ ✓' : 'نسخ الرسالة'}
        </button>
      </div>
    </div>
  )
}
