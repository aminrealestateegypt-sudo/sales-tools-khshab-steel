import React from 'react'
import { TARGET_300M, K36_UNITS, PROJECTS } from '../data'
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

function KPI({ label, value, sub, color = 'amber' }) {
  const colors = {
    amber: 'from-amber-600/20 to-amber-500/5 border-amber-500/30 text-amber-400',
    green: 'from-green-600/20 to-green-500/5 border-green-500/30 text-green-400',
    blue:  'from-blue-600/20 to-blue-500/5 border-blue-500/30 text-blue-400',
    red:   'from-red-600/20 to-red-500/5 border-red-500/30 text-red-400',
  }
  return (
    <div className={`card bg-gradient-to-br ${colors[color]}`}>
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <p className={`text-2xl font-bold ${colors[color].split(' ').pop()}`}>{value}</p>
      {sub && <p className="text-gray-500 text-xs mt-1">{sub}</p>}
    </div>
  )
}

export default function Dashboard() {
  const pct = ((soldValue / TARGET_300M) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">لوحة القيادة</h2>
          <p className="text-gray-400 text-sm">الهدف السنوي: 300 مليون جنيه</p>
        </div>
        <div className="text-left">
          <p className="text-gray-400 text-xs">آخر تحديث</p>
          <p className="text-white text-sm font-medium">{new Date().toLocaleDateString('ar-EG')}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="card">
        <div className="flex justify-between items-center mb-3">
          <span className="font-bold text-lg text-white">التقدم نحو هدف 300M</span>
          <span className="text-amber-400 font-bold text-xl">{pct}%</span>
        </div>
        <div className="w-full bg-[#141824] rounded-full h-4">
          <div
            className="gold-gradient h-4 rounded-full transition-all duration-700"
            style={{ width: `${Math.max(pct, 1)}%` }}
          />
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span className="text-green-400">محقق: {fmtM(soldValue)} ج</span>
          <span className="text-gray-400">المتبقي: {fmtM(TARGET_300M - soldValue)} ج</span>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label="قيمة المحفظة (K36)" value={fmtM(k36Total) + ' ج'} sub="60.5M EGP" color="amber" />
        <KPI label="وحدات متاحة" value={`${available} / ${K36_UNITS.length}`} sub="K36 — بيت الوطن" color="green" />
        <KPI label="وحدات محجوزة" value={reserved} sub={`قيمة: ${fmtM(soldValue)} ج`} color="blue" />
        <KPI label="متابعين الصفحة" value="15" sub="فيسبوك — نمو مطلوب" color="red" />
      </div>

      {/* Chart */}
      <div className="card">
        <h3 className="font-bold text-white mb-4">مسار الوصول لـ 300M (مليون جنيه/شهر)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={monthlyTarget}>
            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d97706" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ background: '#1e2433', border: '1px solid #2d3748', borderRadius: 8 }}
              labelStyle={{ color: '#f3f4f6' }}
            />
            <Area type="monotone" dataKey="target" stroke="#d97706" fill="url(#goldGrad)" name="الهدف (M)" strokeWidth={2} />
            <Area type="monotone" dataKey="actual" stroke="#10b981" fill="none" name="الفعلي (M)" strokeWidth={2} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
        <p className="text-gray-500 text-xs text-center mt-2">الهدف: 25M/شهر × 12 = 300M سنوياً</p>
      </div>

      {/* Roadmap */}
      <div className="card">
        <h3 className="font-bold text-white mb-4">خطة التوسع — 4 محاور رئيسية</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { phase: '1', title: 'تفعيل K36', desc: 'إغلاق الـ 15 وحدة = 60.5M EGP', icon: '🏗️', status: 'جارٍ', color: 'amber' },
            { phase: '2', title: 'إضافة مشاريع جديدة', desc: '3-4 مشاريع × 60M = 180-240M', icon: '🏙️', status: 'مطلوب', color: 'blue' },
            { phase: '3', title: 'الظهور الرقمي', desc: 'Facebook + Instagram + Leads System', icon: '📱', status: 'مطلوب', color: 'green' },
            { phase: '4', title: 'شبكة الوسطاء', desc: 'بروكرز + إحالات = مبيعات بدون إعلانات', icon: '🤝', status: 'مطلوب', color: 'purple' },
          ].map(item => (
            <div key={item.phase} className="flex items-start gap-3 p-3 bg-[#141824] rounded-lg">
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="font-bold text-white text-sm">{item.title}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    item.status === 'جارٍ' ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-700 text-gray-400'
                  }`}>{item.status}</span>
                </div>
                <p className="text-gray-400 text-xs mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
