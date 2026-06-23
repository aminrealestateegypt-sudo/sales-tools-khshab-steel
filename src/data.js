export const K36_UNITS = [
  { id: 'G1',  floor: 'أرضي',  area: 142, extra: 'حديقة 77م²', q5: 47925,  q4: 59906,  cash: 3408000,  status: 'متاحة' },
  { id: 'G2',  floor: 'أرضي',  area: 158, extra: 'حديقة 77م²', q5: 53325,  q4: 66656,  cash: 3792000,  status: 'متاحة' },
  { id: 'G3',  floor: 'أرضي',  area: 153, extra: 'حديقة 73م²', q5: 51638,  q4: 64547,  cash: 3672000,  status: 'متاحة' },
  { id: '101', floor: 'الأول', area: 192, extra: '—',           q5: 67200,  q4: 84000,  cash: 4608000,  status: 'متاحة' },
  { id: '102', floor: 'الأول', area: 183, extra: '—',           q5: 64050,  q4: 80062,  cash: 4392000,  status: 'متاحة' },
  { id: '103', floor: 'الأول', area: 179, extra: '—',           q5: 62650,  q4: 78312,  cash: 4296000,  status: 'متاحة' },
  { id: '204', floor: 'الثاني', area: 192, extra: '—',          q5: 67200,  q4: 84000,  cash: 4608000,  status: 'متاحة' },
  { id: '205', floor: 'الثاني', area: 183, extra: '—',          q5: 64050,  q4: 80062,  cash: 4392000,  status: 'متاحة' },
  { id: '206', floor: 'الثاني', area: 179, extra: '—',          q5: 62650,  q4: 78312,  cash: 4296000,  status: 'متاحة' },
  { id: '307', floor: 'الثالث', area: 192, extra: '—',          q5: 67200,  q4: 84000,  cash: 4608000,  status: 'محجوزة' },
  { id: '308', floor: 'الثالث', area: 183, extra: '—',          q5: 64050,  q4: 80062,  cash: 4392000,  status: 'متاحة' },
  { id: '309', floor: 'الثالث', area: 179, extra: '—',          q5: 62650,  q4: 78312,  cash: 4296000,  status: 'متاحة' },
  { id: '401', floor: 'روف',   area: 137, extra: 'روف 32م²',   q5: 46238,  q4: 57797,  cash: 3288000,  status: 'متاحة' },
  { id: '402', floor: 'روف',   area: 146, extra: 'روف 38م²',   q5: 49275,  q4: 61594,  cash: 3504000,  status: 'متاحة' },
  { id: '403', floor: 'روف',   area: 124, extra: 'روف 77م²',   q5: 41850,  q4: 52312,  cash: 2976000,  status: 'متاحة' },
]

export const PROJECTS = [
  {
    id: 'k36',
    name: 'K36',
    developer: 'MIS Development',
    location: 'الحي الرابع، بيت الوطن، التجمع الخامس',
    units: 15,
    minArea: 124,
    maxArea: 192,
    pricePerMeterCash: 24000,
    pricePerMeterInstallment: 27500,
    delivery: '24 شهر',
    highlight: '5 دق. من نادي الأهلي',
    totalValue: K36_UNITS.reduce((s, u) => s + u.cash, 0),
    status: 'قيد البناء',
    units_data: K36_UNITS,
  },
  {
    id: 'project94',
    name: 'مشروع 94',
    developer: 'قيد الإضافة',
    location: 'العاصمة الإدارية',
    units: 0,
    totalValue: 0,
    status: 'قريباً',
    units_data: [],
  },
]

export const TEAM = [
  { name: 'Ahmed Amin',    role: 'المدير العام',     color: 'green'  },
  { name: 'Ahmed Essam',   role: 'مبيعات',           color: 'blue'   },
  { name: 'Fatma El Saoudy', role: 'مبيعات',         color: 'pink'   },
]

export const TARGET_300M = 300_000_000
