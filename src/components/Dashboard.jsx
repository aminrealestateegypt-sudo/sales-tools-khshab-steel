import React from 'react'
import { TARGET_300M, K36_UNITS } from '../data'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const fmt = (n) => new Intl.NumberFormat('ar-EG').format(n)
const fmtM = (n) => (n / 1_000_000).toFixed(1) + 'M'

const k36Total = K36_UNITS.reduce((s, u) => s + u.cash, 0)
const available = K36_UNITS.filter(u => u.status === 'متاحة').length
const reserved = K36_UNITS.filter(u => u.status === 'محجوزة').length
const soldValue = reserved * (k36Total / K36_UNITS.length)

const monthlyTarget = [
  { month: 'يناير', actual: 0, target: 25 },
  { month: 'فبراير', actual: 0, target: 25 },
  { month: 'مارس', actual: 0, target: 25 },
  { month: 'أبريل', actual: 0, target: 25 },
  { month: 'مايو', actual: 0, target: 25 },
  { month: 'يونيو', actual: 0, target: 25 },
  { month: 'يوليو', actual: 0, target: 25 },
  { month: 'أغسطس', actual: 0, target: 25 },
  { month: 'سبتمبر', actual: 0, target: 25 },
  { month: 'أكتوبر', actual: 0, target: 25 },
  { month: 'نوفمبر', actual: 0, target: 25 },
  { month: 'ديسمبر', actual: 0, target: 25 },
]

const KPI_STYLES = {
  gold:   { bg: 'var(--gold-subtle)',                border: 'var(--gold-border2)', value: 'var(--gold)'   },
  green:  { bg: 'rgba(127,232,160,0.08)',            border: 'rgba(127,232,160,0.3)', value: '#7FE8A0'     },
  blue:   { bg: 'rgba(147,197,253,0.08)',            border: 'rgba(147,197,253,0.3)', value: '#93C5FD'     },
  red:    { bg: 'rgba(232,127,127,0.08)',            border: 'rgba(232,127,127,0.3)', value: '#E87F7F'     },
}

function KPI({ label, value, sub, color = 'gold' }) {
  const s = KPI_STYLES[color]
  return (
    <div className="rounded-xl p-5 bracket-box" style={{ background: s.bg, border: `1px solid ${s.border}` }}>
      <p className="section-label mb-2">{label}</p>
      <p className="text-2xl font-bold" style={{ color: s.value }}>{value}</p>
      {sub && <p className="text-xs mt-1" style={{ color: 'var(--ink-200)' }}>{sub}</p>}
    </div>
  )
}

export default function Dashboard() {
  const pct = ((soldValue / TARGET_300M) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--cream)' }}>لوحة القيادة</h2>
          <p className="section-label mt-1">الهدف السنوي: ٣٠٠ مليون جنيه</p>
        </div>
        <div className="text-left">
          <p className="section-label">آخر تحديث</p>
          <p className="text-sm font-medium mt-1" style={{ color: 'var(--cream-muted)' }}>{new Date().toLocaleDateString('ar-EG')}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="card bracket-box">
        <div className="flex justify-between items-center mb-3">
          <span className="font-bold" style={{ color: 'var(--cream)' }}>التقدم نحو هدف 300M</span>
          <span className="text-xl font-bold" style={{ color: 'var(--gold)' }}>{pct}%</span>
        </div>
        <div className="w-full rounded-full h-3" style={{ background: 'var(--ink-700)' }}>
          <div
            className="gold-gradient h-3 rounded-full transition-all duration-700"
            style={{ width: `${Math.max(parseFloat(pct), 1)}%` }}
          />
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span style={{ color: '#7FE8A0' }}>محقق: {fmtM(soldValue)} ج</span>
          <span style={{ color: 'var(--ink-200)' }}>المتبقي: {fmtM(TARGET_300M - soldValue)} ج</span>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label="قيمة المحفظة (K36)" value={fmtM(k36Total) + ' ج'} sub="60.5M EGP" color="gold" />
        <KPI label="وحدات متاحة" value={`${available} / ${K36_UNITS.length}`} sub="K36 — بيت الوطن" color="green" />
        <KPI label="وحدات محجوزة" value={reserved} sub={`قيمة: ${fmtM(soldValue)} ج`} color="blue" />
        <KPI label="متابعين الصفحة" value="15" sub="فيسبوك — نمو مطلوب" color="red" />
      </div>

      {/* Chart */}
      <div className="card">
        <h3 className="font-bold mb-1" style={{ color: 'var(--cream)' }}>مسار الوصول لـ 300M</h3>
        <p className="section-label mb-4">مليون جنيه / شهر</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={monthlyTarget}>
            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C9A96E" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#C9A96E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: 'var(--ink-200)', fontSize: 10 }} />
            <YAxis tick={{ fill: 'var(--ink-200)', fontSize: 10 }} />
            <Tooltip
              contentStyle={{ background: 'var(--ink-800)', border: '1px solid var(--gold-border)', borderRadius: 8 }}
              labelStyle={{ color: 'var(--cream)' }}
            />
            <Area type="monotone" dataKey="target" stroke="#C9A96E" fill="url(#goldGrad)" name="الهدف (M)" strokeWidth={2} />
            <Area type="monotone" dataKey="actual" stroke="#7FE8A0" fill="none" name="الفعلي (M)" strokeWidth={2} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
        <p className="section-label text-center mt-2">الهدف: 25M/شهر × 12 = 300M سنوياً</p>
      </div>

      {/* Roadmap */}
      <div className="card">
        <h3 className="font-bold mb-1" style={{ color: 'var(--cream)' }}>خطة التوسع</h3>
        <p className="section-label mb-4">4 محاور رئيسية للنمو</p>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            { title: 'تفعيل K36', desc: 'إغلاق الـ 15 وحدة = 60.5M EGP', icon: '🏗️', status: 'جارٍ', active: true },
            { title: 'إضافة مشاريع جديدة', desc: '3-4 مشاريع × 60M = 180-240M', icon: '🏙️', status: 'مطلوب', active: false },
            { title: 'الظهور الرقمي', desc: 'Facebook + Instagram + Leads System', icon: '📱', status: 'مطلوب', active: false },
            { title: 'شبكة الوسطاء', desc: 'بروكرز + إحالات = مبيعات بدون إعلانات', icon: '🤝', status: 'مطلوب', active: false },
          ].map(item => (
            <div key={item.title} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: 'var(--ink-700)' }}>
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="font-bold text-sm" style={{ color: 'var(--cream)' }}>{item.title}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={
                    item.active
                      ? { background: 'var(--gold-subtle)', color: 'var(--gold)' }
                      : { background: 'var(--ink-600)', color: 'var(--ink-200)' }
                  }>{item.status}</span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-200)' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
