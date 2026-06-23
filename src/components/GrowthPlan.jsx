import React, { useState } from 'react'

const phases = [
  {
    id: 1,
    title: 'الظهور الرقمي — من 15 لـ 10,000 متابع',
    icon: '📱',
    color: 'blue',
    timeline: 'شهر 1–3',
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
    color: 'gold',
    timeline: 'شهر 1–6',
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

const COLOR_MAP = {
  blue:   { bg: 'rgba(147,197,253,0.07)',  border: 'rgba(147,197,253,0.3)',  text: '#93C5FD',         badge: { bg: 'rgba(147,197,253,0.15)', color: '#93C5FD' } },
  gold:   { bg: 'var(--gold-subtle)',       border: 'var(--gold-border2)',    text: 'var(--gold)',     badge: { bg: 'var(--gold-subtle)', color: 'var(--gold)' } },
  green:  { bg: 'rgba(127,232,160,0.07)',  border: 'rgba(127,232,160,0.3)',  text: '#7FE8A0',         badge: { bg: 'rgba(127,232,160,0.15)', color: '#7FE8A0' } },
  purple: { bg: 'rgba(216,180,254,0.07)',  border: 'rgba(216,180,254,0.3)',  text: '#D8B4FE',         badge: { bg: 'rgba(216,180,254,0.15)', color: '#D8B4FE' } },
}

export default function GrowthPlan() {
  const [open, setOpen] = useState(1)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold" style={{ color: 'var(--cream)' }}>خطة التوسع</h2>
        <p className="section-label mt-1">4 محاور رئيسية للوصول لـ 300M</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'K36 متاح', value: '60.5M ج', sub: '14 وحدة', color: 'gold' },
          { label: 'هدف الليدز', value: '300+/شهر', sub: 'Facebook + Insta', color: 'blue' },
          { label: 'مشاريع جديدة', value: '4–5', sub: '200–240M EGP', color: 'purple' },
          { label: 'شبكة الوسطاء', value: '20–30', sub: '30% من المبيعات', color: 'green' },
        ].map(item => {
          const c = COLOR_MAP[item.color]
          return (
            <div key={item.label} className="rounded-xl p-4 text-center bracket-box" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
              <p className="text-xl font-bold" style={{ color: c.text }}>{item.value}</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--cream-muted)' }}>{item.label}</p>
              <p className="section-label mt-0.5">{item.sub}</p>
            </div>
          )
        })}
      </div>

      {/* Phase Accordion */}
      <div className="space-y-3">
        {phases.map(phase => {
          const c = COLOR_MAP[phase.color]
          const isOpen = open === phase.id
          return (
            <div key={phase.id} className="rounded-xl p-5 transition-all" style={{ background: 'var(--ink-800)', border: `1px solid ${isOpen ? c.border : 'var(--gold-border)'}` }}>
              <button
                className="w-full flex items-center justify-between"
                onClick={() => setOpen(isOpen ? null : phase.id)}
              >
                <div className="flex items-center gap-3 text-right">
                  <span className="text-2xl">{phase.icon}</span>
                  <div>
                    <p className="font-bold text-sm" style={{ color: 'var(--cream)' }}>{phase.title}</p>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: c.badge.bg, color: c.badge.color }}>{phase.timeline}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--ink-600)', color: 'var(--ink-200)' }}>{phase.target}</span>
                    </div>
                  </div>
                </div>
                <span className="text-2xl transition-transform" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', color: c.text }}>⌄</span>
              </button>

              {isOpen && (
                <div className="mt-5 space-y-5 pt-5" style={{ borderTop: '1px solid var(--gold-border)' }}>
                  {phase.actions.map(action => (
                    <div key={action.title}>
                      <p className="font-bold text-sm mb-2" style={{ color: c.text }}>▸ {action.title}</p>
                      <ul className="space-y-1.5">
                        {action.steps.map(step => (
                          <li key={step} className="flex items-start gap-2 text-sm" style={{ color: 'var(--cream-muted)' }}>
                            <span className="mt-0.5 text-xs" style={{ color: c.text }}>✓</span>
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
      <div className="card bracket-box" style={{ borderColor: 'var(--gold-border2)', borderWidth: '1.5px', background: 'linear-gradient(135deg, var(--gold-subtle), transparent)' }}>
        <h3 className="font-bold mb-4 text-center" style={{ color: 'var(--cream)' }}>معادلة الـ 300M</h3>
        <div className="space-y-3">
          {[
            { project: 'K36 — بيت الوطن (15 وحدة)', value: 60.5, active: true },
            { project: 'مشروع 2 — قيد الإضافة', value: 0, active: false },
            { project: 'مشروع 3 (عاصمة إدارية)', value: 0, active: false },
            { project: 'مشروع 4 (تجاري/فندقي)', value: 0, active: false },
            { project: 'مشروع 5 (مخطط)', value: 0, active: false },
          ].map(item => (
            <div key={item.project} className="flex justify-between text-sm">
              <span style={{ color: item.active ? 'var(--cream-muted)' : 'var(--ink-300)' }}>{item.project}</span>
              <span className="font-bold" style={{ color: item.active ? 'var(--gold)' : 'var(--ink-400)' }}>
                {item.value > 0 ? `${item.value}M ج` : '—'}
              </span>
            </div>
          ))}
          <div className="flex justify-between pt-3" style={{ borderTop: '1px solid var(--gold-border)' }}>
            <span className="font-bold" style={{ color: 'var(--cream)' }}>الهدف الإجمالي</span>
            <span className="font-bold text-xl" style={{ color: 'var(--gold)' }}>300M ج</span>
          </div>
        </div>
        <p className="section-label text-center mt-3">K36 وحده = 20% من الهدف — المطلوب: إضافة 4 مشاريع بمستوى مماثل</p>
      </div>
    </div>
  )
}
