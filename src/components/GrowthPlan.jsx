import React, { useState } from 'react'

const phases = [
  {
    id: 1,
    title: 'الظهور الرقمي — من 15 لـ 10,000 متابع',
    icon: '📱',
    color: 'blue',
    timeline: 'شهر 1–3',
    status: 'ابدأ الآن',
    target: 'جذب 300–500 Lead/شهر',
    actions: [
      {
        title: 'محتوى الـ Facebook & Instagram',
        steps: [
          'نشر 3 بوستات/أسبوع: منطقة + مشروع + توعوي',
          'Reel يومي أو كل يومين: جولة في K36',
          'قصص يومية: أسعار + مقارنات + استفتاء',
          'لايف شهري: جولة في الموقع مع المطور',
        ],
      },
      {
        title: 'إعلانات ممكنة بـ 5,000 ج/شهر',
        steps: [
          'Lead Gen: 2,000 ج → 100–150 lead/شهر',
          'Retargeting: 1,500 ج → زوار سابقين',
          'Awareness: 1,500 ج → بناء جمهور',
        ],
      },
      {
        title: 'الظهور في Google',
        steps: [
          'Google My Business: سجل شركة A+ Property',
          'مقالات: "شقق للبيع في بيت الوطن"',
          'YouTube: فيديو جولة K36 محسّن SEO',
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'حلول المستثمرين — استهداف أصحاب رأس المال',
    icon: '💼',
    color: 'amber',
    timeline: 'شهر 1–6',
    status: 'أولوية عالية',
    target: 'إغلاق 20% من الصفقات للاستثمار',
    actions: [
      {
        title: 'حزمة الاستثمار (هذه الأداة)',
        steps: [
          'حاسبة ROI تلقائية لكل وحدة (موجودة هنا)',
          'Pitch Deck لكل مشروع: PPT احترافي',
          'مقارنة: العقار vs البنك vs البورصة',
          'دراسة جدوى لكل نوع وحدة',
        ],
      },
      {
        title: 'استهداف المغتربين (Gulf)',
        steps: [
          'إعلانات Facebook مستهدفة: مصريون في الخليج',
          'واتساب: مجموعات المغتربين المصريين',
          'محتوى بالإنجليزي لهذه الشريحة',
          'سهولة الدفع عن بُعد + توكيلات رسمية',
        ],
      },
      {
        title: 'شبكة المستثمرين',
        steps: [
          'ندوة شهرية (أونلاين): فرص العقار في 2026',
          'Email list للمستثمرين المهتمين',
          'تقرير شهري: أداء السوق العقاري',
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'حلول المشترين — تسهيل رحلة الشراء',
    icon: '🏠',
    color: 'green',
    timeline: 'شهر 1–4',
    status: 'أولوية عالية',
    target: 'رفع معدل التحويل من Lead لـ Sale',
    actions: [
      {
        title: 'أدوات المشتري (هذه الأداة)',
        steps: [
          'حاسبة الأقساط التفاعلية (موجودة هنا)',
          'مقارنة الوحدات جنباً لجنب',
          'رسالة واتساب جاهزة بنقرة',
          'جدول الدفعات واضح ومفصّل',
        ],
      },
      {
        title: 'تجربة المشاهدة',
        steps: [
          'فيديو جولة داخلية لكل نوع وحدة',
          'خريطة تفاعلية: الموقع + الخدمات القريبة',
          'جدولة زيارة الموقع من الأداة مباشرة',
          'ملف PDF للوحدة يُرسل فوراً لأي عميل',
        ],
      },
      {
        title: 'متابعة ما بعد الاهتمام',
        steps: [
          'سكريبت واتساب: رد خلال 5 دقائق',
          'سلسلة رسائل: follow-up 1–3–7 أيام',
          'Notion CRM: تتبع كل عميل (موجود)',
          'تذكيرات تلقائية لفريق المبيعات',
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'التوسع في المحفظة — من 60M لـ 300M',
    icon: '🏙️',
    color: 'purple',
    timeline: 'شهر 3–12',
    status: 'مطلوب للوصول للهدف',
    target: '4–5 مشاريع إضافية × 50M = 200–250M',
    actions: [
      {
        title: 'مشاريع العاصمة الإدارية',
        steps: [
          'R7 و R8: شقق وتجاري — أسعار مرتفعة',
          'Down Town: فرصة تجارية وفندقية',
          'MU23: وحدات طبية وإدارية',
          'التواصل مع مطورين: Ora / Talaat Mostafa',
        ],
      },
      {
        title: 'تنويع نوع العقار',
        steps: [
          'تجاري: محلات + مكاتب = عميل مختلف',
          'فندقي: Serviced Apartments = عائد إيجاري أعلى',
          'أراضي: للمستثمر الذي يريد البناء',
        ],
      },
      {
        title: 'شبكة الوسطاء (Brokers)',
        steps: [
          'تسجيل 20–30 بروكر في النظام',
          'عمولة واضحة + نظام تتبع الإحالات',
          'تدريب البروكرز على الأداة والمشاريع',
          'هدف: 30% من المبيعات عبر البروكرز',
        ],
      },
    ],
  },
]

const colorMap = {
  blue:   { bg: 'bg-blue-500/10',   border: 'border-blue-500/30',   text: 'text-blue-400',   badge: 'bg-blue-500/20 text-blue-400'   },
  amber:  { bg: 'bg-amber-500/10',  border: 'border-amber-500/30',  text: 'text-amber-400',  badge: 'bg-amber-500/20 text-amber-400'  },
  green:  { bg: 'bg-green-500/10',  border: 'border-green-500/30',  text: 'text-green-400',  badge: 'bg-green-500/20 text-green-400'  },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', badge: 'bg-purple-500/20 text-purple-400' },
}

export default function GrowthPlan() {
  const [open, setOpen] = useState(1)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">خطة التوسع — الوصول لـ 300M</h2>
        <p className="text-gray-400 text-sm">4 محاور رئيسية للنمو في الظهور وتقديم الحلول للمستثمرين والمشترين</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'K36 متاح', value: '60.5M ج', sub: '14 وحدة', color: 'amber' },
          { label: 'هدف الليدز', value: '300+/شهر', sub: 'Facebook + Insta', color: 'blue' },
          { label: 'هدف مشاريع جديدة', value: '4–5', sub: '200–240M EGP', color: 'purple' },
          { label: 'هدف شبكة الوسطاء', value: '20–30', sub: '30% من المبيعات', color: 'green' },
        ].map(item => {
          const c = colorMap[item.color]
          return (
            <div key={item.label} className={`card ${c.bg} border ${c.border} text-center`}>
              <p className={`text-xl font-bold ${c.text}`}>{item.value}</p>
              <p className="text-white text-xs font-medium mt-0.5">{item.label}</p>
              <p className="text-gray-500 text-xs">{item.sub}</p>
            </div>
          )
        })}
      </div>

      {/* Phase Accordion */}
      <div className="space-y-3">
        {phases.map(phase => {
          const c = colorMap[phase.color]
          const isOpen = open === phase.id
          return (
            <div key={phase.id} className={`card border ${isOpen ? c.border : 'border-[#2d3748]'} transition-all`}>
              <button
                className="w-full flex items-center justify-between"
                onClick={() => setOpen(isOpen ? null : phase.id)}
              >
                <div className="flex items-center gap-3 text-right">
                  <span className="text-2xl">{phase.icon}</span>
                  <div>
                    <p className="font-bold text-white text-sm">{phase.title}</p>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${c.badge}`}>{phase.timeline}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-700 text-gray-300">{phase.target}</span>
                    </div>
                  </div>
                </div>
                <span className={`text-2xl transition-transform ${isOpen ? 'rotate-180' : ''} ${c.text}`}>⌄</span>
              </button>

              {isOpen && (
                <div className="mt-5 space-y-5 border-t border-[#2d3748] pt-5">
                  {phase.actions.map(action => (
                    <div key={action.title}>
                      <p className={`font-bold text-sm ${c.text} mb-2`}>▸ {action.title}</p>
                      <ul className="space-y-1.5">
                        {action.steps.map(step => (
                          <li key={step} className="flex items-start gap-2 text-sm text-gray-300">
                            <span className={`mt-0.5 text-xs ${c.text}`}>✓</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* 300M Math */}
      <div className="card border-2 border-amber-500/40 bg-gradient-to-br from-amber-600/10 to-transparent">
        <h3 className="font-bold text-white mb-4 text-center">معادلة الـ 300M</h3>
        <div className="space-y-3">
          {[
            { project: 'K36 — بيت الوطن (15 وحدة)', value: 60.5, color: 'text-amber-400' },
            { project: 'مشروع 94 — قيد الإضافة', value: 0, color: 'text-gray-500' },
            { project: 'مشروع 3 (عاصمة إدارية)', value: 0, color: 'text-gray-500' },
            { project: 'مشروع 4 (تجاري/فندقي)', value: 0, color: 'text-gray-500' },
            { project: 'مشروع 5 (مخطط)', value: 0, color: 'text-gray-500' },
          ].map(item => (
            <div key={item.project} className="flex justify-between text-sm">
              <span className="text-gray-400">{item.project}</span>
              <span className={`font-bold ${item.color}`}>
                {item.value > 0 ? `${item.value}M ج` : '—'}
              </span>
            </div>
          ))}
          <div className="border-t border-amber-500/30 pt-3 flex justify-between">
            <span className="text-white font-bold">الهدف الإجمالي</span>
            <span className="text-amber-400 font-bold text-xl">300M ج</span>
          </div>
        </div>
        <p className="text-gray-500 text-xs text-center mt-3">
          K36 وحده = 20% من الهدف. المطلوب: إضافة 4 مشاريع بمستوى مماثل
        </p>
      </div>
    </div>
  )
}
