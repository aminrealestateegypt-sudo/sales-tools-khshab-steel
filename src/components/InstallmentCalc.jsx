import React, { useState } from 'react'
import { K36_UNITS } from '../data'

const fmt = (n) => new Intl.NumberFormat('ar-EG').format(Math.round(n))

export default function InstallmentCalc() {
  const [selectedUnit, setSelectedUnit] = useState(K36_UNITS[0].id)
  const [years, setYears] = useState(5)
  const [payType, setPayType] = useState('installment')

  const unit = K36_UNITS.find(u => u.id === selectedUnit)
  const totalInstallmentPrice = unit.q5 * 12 * 5
  const totalCash = unit.cash

  const booking = totalInstallmentPrice * 0.02
  const contract = totalInstallmentPrice * 0.23
  const installmentTotal = totalInstallmentPrice * 0.60
  const delivery = totalInstallmentPrice * 0.15

  const monthly = years === 5 ? unit.q5 : unit.q4
  const totalPrice = payType === 'cash' ? totalCash : totalInstallmentPrice

  const saving = totalInstallmentPrice - totalCash

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">حاسبة الأقساط للمشتري</h2>
        <p className="text-gray-400 text-sm">احسب قسطك الشهري لأي وحدة في K36</p>
      </div>

      {/* Unit Selector */}
      <div className="card">
        <h3 className="font-bold text-white mb-3">اختر الوحدة</h3>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
          {K36_UNITS.map(u => (
            <button
              key={u.id}
              onClick={() => setSelectedUnit(u.id)}
              disabled={u.status !== 'متاحة'}
              className={`p-2 rounded-lg text-sm border transition-all ${
                selectedUnit === u.id
                  ? 'border-amber-500 bg-amber-500/20 text-amber-400'
                  : u.status !== 'متاحة'
                  ? 'border-gray-700 text-gray-600 cursor-not-allowed'
                  : 'border-[#2d3748] text-gray-300 hover:border-amber-500/50'
              }`}
            >
              <p className="font-bold">{u.id}</p>
              <p className="text-xs">{u.area}م²</p>
            </button>
          ))}
        </div>
      </div>

      {/* Payment Type */}
      <div className="grid md:grid-cols-2 gap-4">
        <div
          onClick={() => setPayType('installment')}
          className={`card cursor-pointer border-2 transition-all ${payType === 'installment' ? 'border-amber-500' : 'border-transparent'}`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${payType === 'installment' ? 'border-amber-500' : 'border-gray-600'}`}>
              {payType === 'installment' && <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />}
            </div>
            <div>
              <p className="font-bold text-white">تقسيط</p>
              <p className="text-gray-400 text-xs">نظام الأقساط المريح</p>
            </div>
          </div>
        </div>
        <div
          onClick={() => setPayType('cash')}
          className={`card cursor-pointer border-2 transition-all ${payType === 'cash' ? 'border-green-500' : 'border-transparent'}`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${payType === 'cash' ? 'border-green-500' : 'border-gray-600'}`}>
              {payType === 'cash' && <div className="w-2.5 h-2.5 rounded-full bg-green-500" />}
            </div>
            <div>
              <p className="font-bold text-white">كاش</p>
              <p className="text-green-400 text-xs">خصم {fmt(saving)} ج</p>
            </div>
          </div>
        </div>
      </div>

      {/* Years Selector (only for installment) */}
      {payType === 'installment' && (
        <div className="card">
          <h3 className="font-bold text-white mb-3">مدة السداد</h3>
          <div className="flex gap-3">
            {[4, 5].map(y => (
              <button
                key={y}
                onClick={() => setYears(y)}
                className={`flex-1 py-3 rounded-lg font-bold text-lg border-2 transition-all ${
                  years === y ? 'border-amber-500 bg-amber-500/20 text-amber-400' : 'border-[#2d3748] text-gray-400'
                }`}
              >
                {y} سنوات
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Result Card */}
      <div className="card border-2 border-amber-500/50 bg-gradient-to-br from-amber-600/10 to-transparent">
        <div className="text-center mb-5">
          <p className="text-gray-400 text-sm">وحدة {unit.id} — {unit.area}م² {unit.extra !== '—' ? `+ ${unit.extra}` : ''}</p>
          {payType === 'installment' ? (
            <>
              <p className="text-5xl font-bold text-amber-400 mt-2">{fmt(monthly)}</p>
              <p className="text-gray-400">جنيه / شهر × {years * 12} شهراً</p>
            </>
          ) : (
            <>
              <p className="text-5xl font-bold text-green-400 mt-2">{fmt(unit.cash)}</p>
              <p className="text-gray-400">جنيه — دفع كاش</p>
            </>
          )}
        </div>

        {payType === 'installment' && (
          <div className="space-y-3 border-t border-[#2d3748] pt-4">
            <h4 className="font-bold text-white text-sm">جدول الدفعات:</h4>
            <div className="space-y-2">
              {[
                { label: '🔑 حجز (2%)', value: booking, color: 'text-amber-400' },
                { label: '📄 تعاقد (23%)', value: contract, color: 'text-blue-400' },
                { label: `📅 أقساط شهرية (60%) — ${years}س`, value: installmentTotal, color: 'text-green-400' },
                { label: '🏠 استلام (15%)', value: delivery, color: 'text-purple-400' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-gray-400">{item.label}</span>
                  <span className={`font-bold ${item.color}`}>{fmt(item.value)} ج</span>
                </div>
              ))}
              <div className="flex justify-between text-sm border-t border-[#2d3748] pt-2">
                <span className="text-gray-300 font-bold">الإجمالي</span>
                <span className="text-white font-bold">{fmt(totalInstallmentPrice)} ج</span>
              </div>
            </div>
          </div>
        )}

        {payType === 'cash' && (
          <div className="text-center border-t border-[#2d3748] pt-4">
            <p className="text-green-400 font-bold">توفير {fmt(saving)} ج مقارنة بالتقسيط</p>
            <p className="text-gray-400 text-xs mt-1">سعر م² = 24,000 ج فقط</p>
          </div>
        )}
      </div>

      {/* WhatsApp Template */}
      <div className="card">
        <h3 className="font-bold text-white mb-3">رسالة واتساب جاهزة للإرسال</h3>
        <div className="bg-[#141824] rounded-lg p-4 text-sm text-gray-300 leading-relaxed" dir="rtl">
          <p>السلام عليكم،</p>
          <p className="mt-2">بناءً على اهتمامك بمشروع K36 في بيت الوطن، إليك تفاصيل <strong className="text-amber-400">وحدة {unit.id}</strong>:</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>المساحة: {unit.area} م² {unit.extra !== '—' ? `+ ${unit.extra}` : ''}</li>
            {payType === 'installment'
              ? <li>القسط الشهري: <strong className="text-amber-400">{fmt(monthly)} ج</strong> × {years * 12} شهر</li>
              : <li>السعر النهائي كاش: <strong className="text-green-400">{fmt(unit.cash)} ج</strong></li>
            }
            <li>تسليم خلال 24 شهر (البناء جاري)</li>
          </ul>
          <p className="mt-2">الموقع: الحي الرابع، بيت الوطن — 5 دقائق من نادي الأهلي</p>
          <p className="mt-2">للتواصل والحجز: A+ Property</p>
        </div>
        <button
          onClick={() => {
            const text = `السلام عليكم،\nبناءً على اهتمامك بمشروع K36 في بيت الوطن، إليك تفاصيل وحدة ${unit.id}:\n• المساحة: ${unit.area} م²${unit.extra !== '—' ? ` + ${unit.extra}` : ''}\n• ${payType === 'installment' ? `القسط الشهري: ${fmt(monthly)} ج × ${years * 12} شهر` : `السعر كاش: ${fmt(unit.cash)} ج`}\n• تسليم 24 شهر\nالموقع: بيت الوطن، التجمع الخامس — A+ Property`
            navigator.clipboard.writeText(text)
            alert('تم نسخ الرسالة!')
          }}
          className="btn-gold w-full mt-3"
        >
          نسخ الرسالة
        </button>
      </div>
    </div>
  )
}
