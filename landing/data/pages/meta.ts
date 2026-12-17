import type { Locale, WrittenLocale } from '@/lib/i18n'
import { cyrillicDeep } from '@/lib/cyrillic'
import type { PageKey } from '@/lib/routes'
import type { PageMeta } from './types'

// Title'da qidiriladigan so'z BOSHIDA turadi: Google sarlavhaning boshiga
// ko'proq e'tibor beradi, uzun sarlavha esa oxiridan qirqiladi.
const WRITTEN: Record<PageKey, Record<WrittenLocale, PageMeta>> = {
  home: {
    uz: {
      title: "O'quv markaz uchun CRM va dastur — ALIA | CRM для учебного центра",
      description:
        "O'quv markaz dasturi: lidlar CRM, elektron davomat, to'lovlar va qarzdorlik nazorati, guruhlar va dars jadvali — bitta tizimda. Birinchi oy bepul.",
      label: 'Bosh sahifa',
    },
    ru: {
      title: 'CRM для учебного центра и программа учёта — ALIA | O‘quv markaz uchun CRM',
      description:
        'Программа для учебного центра: CRM для заявок, электронный журнал посещаемости, контроль оплат и долгов, расписание групп — в одной системе. Первый месяц бесплатно.',
      label: 'Главная',
    },
    en: {
      title: 'CRM and software for learning centers — ALIA',
      description:
        'Learning center software: lead CRM, electronic attendance, payment and debt tracking, groups and class schedule — in one system. First month free.',
      label: 'Home',
    },
  },
  features: {
    uz: {
      title: "O'quv markaz dasturi imkoniyatlari: lidlar, davomat, to'lovlar — ALIA",
      description:
        "ALIA imkoniyatlari: lidlar doskasi va ariza formasi, davomat, hisob-fakturalar va to'lovlar, guruhlar, filiallar, rollar va ruxsatlar. Har rol uchun alohida panel.",
      label: 'Imkoniyatlar',
    },
    ru: {
      title: 'Возможности программы для учебного центра — ALIA',
      description:
        'Возможности ALIA: доска лидов и форма заявки, посещаемость, счета и оплаты, группы, филиалы, роли и права доступа. Отдельная панель для каждой роли.',
      label: 'Возможности',
    },
    en: {
      title: 'Learning center software features: leads, attendance, payments — ALIA',
      description:
        'ALIA features: lead board and enquiry form, attendance, invoices and payments, groups, branches, roles and permissions. A separate panel for every role.',
      label: 'Features',
    },
  },
  attendance: {
    uz: {
      title: "Davomat dasturi o'quv markaz uchun — elektron jurnal | ALIA",
      description:
        "O'quv markaz uchun elektron davomat: o'qituvchi darsda bir necha bosishda belgilaydi, oylik jadval o'zi tuziladi, jurnalni chop etish va Excel'da ochish mumkin.",
      label: 'Davomat dasturi',
    },
    ru: {
      title: 'Учёт посещаемости в учебном центре — электронный журнал | ALIA',
      description:
        'Электронный журнал посещаемости для учебного центра: преподаватель отмечает учеников на уроке в пару нажатий, месячная таблица собирается сама, журнал можно распечатать.',
      label: 'Учёт посещаемости',
    },
    en: {
      title: 'Attendance software for learning centers — electronic register | ALIA',
      description:
        'Electronic attendance for learning centers: teachers mark students in a few taps during class, the monthly table builds itself, and the register can be printed or opened in Excel.',
      label: 'Attendance software',
    },
  },
  payments: {
    uz: {
      title: "O'quvchilar to'lovini nazorat qilish dasturi — qarzdorlik va chek | ALIA",
      description:
        "O'quv markazda to'lov nazorati: oylik hisob-fakturalar, to'lov va qaytarish tarixi, chek chop etish, muddati o'tgan hisoblar va o'quvchi balansi bir joyda.",
      label: "To'lov nazorati",
    },
    ru: {
      title: 'Контроль оплат учеников в учебном центре — долги и чеки | ALIA',
      description:
        'Контроль оплат в учебном центре: ежемесячные счета, история оплат и возвратов, печать чеков, просроченные счета и баланс каждого ученика в одном месте.',
      label: 'Контроль оплат',
    },
    en: {
      title: 'Student payment tracking for learning centers — debts and receipts | ALIA',
      description:
        'Payment tracking for learning centers: monthly invoices, payment and refund history, printed receipts, overdue invoices and every student\'s balance in one place.',
      label: 'Payment tracking',
    },
  },
  leads: {
    uz: {
      title: "O'quv markaz uchun CRM: lidlar va arizalar boshqaruvi | ALIA",
      description:
        "Lidlar CRM: Instagram va Telegram'dagi havola orqali arizalar o'zi tushadi, holat ustunlari, qo'ng'iroq eslatmasi, rad etish sababi va lidni guruhga yozish.",
      label: 'Lidlar CRM',
    },
    ru: {
      title: 'CRM для учебного центра: заявки и лиды | ALIA',
      description:
        'CRM для учебного центра: заявки по ссылке из Instagram и Telegram попадают сами, доска со статусами, напоминание о звонке, причина отказа и запись лида в группу.',
      label: 'CRM для заявок',
    },
    en: {
      title: 'CRM for learning centers: leads and enquiries | ALIA',
      description:
        'Lead CRM for learning centers: enquiries from an Instagram or Telegram link arrive by themselves, a status board, call reminders, rejection reasons and enrolling a lead into a group.',
      label: 'Lead CRM',
    },
  },
  groups: {
    uz: {
      title: "Guruhlar va dars jadvali dasturi o'quv markaz uchun | ALIA",
      description:
        "Guruhlar va dars jadvali: kurs darajalari, toq va juft kunlar, xona va o'qituvchi, guruhga o'quvchi biriktirish, Excel'dan import. O'qituvchi va o'quvchi o'z jadvalini ko'radi.",
      label: 'Guruhlar va jadval',
    },
    ru: {
      title: 'Расписание групп и занятий для учебного центра | ALIA',
      description:
        'Расписание групп: уровни курсов, чётные и нечётные дни, кабинет и преподаватель, запись учеников в группу, импорт из Excel. Преподаватель и ученик видят своё расписание.',
      label: 'Расписание групп',
    },
    en: {
      title: 'Class schedule and group management for learning centers | ALIA',
      description:
        'Groups and class schedule: course levels, odd and even days, room and teacher, adding students to groups, import from Excel. Teachers and students see their own schedule.',
      label: 'Groups and schedule',
    },
  },
  pricing: {
    uz: {
      title: "O'quv markaz CRM narxlari — tariflar | ALIA",
      description:
        "ALIA tariflari o'quvchilar soniga qarab: Start, Standard, Pro, Premium. Hamma tarifda barcha modullar. Uzoq muddatga to'lasangiz chegirma, birinchi oy bepul.",
      label: 'Narxlar',
    },
    ru: {
      title: 'Цены на CRM для учебного центра — тарифы | ALIA',
      description:
        'Тарифы ALIA по числу учеников: Start, Standard, Pro, Premium. Во всех тарифах все модули. Скидка при оплате на долгий срок, первый месяц бесплатно.',
      label: 'Цены',
    },
    en: {
      title: 'Learning center CRM pricing — plans | ALIA',
      description:
        'ALIA plans by number of students: Start, Standard, Pro, Premium. Every plan includes all modules. Discounts for longer periods, first month free.',
      label: 'Pricing',
    },
  },
  faq: {
    uz: {
      title: "Savollar va javoblar — o'quv markaz CRM | ALIA",
      description:
        "ALIA haqida ko'p beriladigan savollar: davomat, to'lovlar, lidlar, guruhlar, filiallar, xavfsizlik va joriy etish. Javobini topmasangiz — savol qoldiring.",
      label: 'Savollar',
    },
    ru: {
      title: 'Вопросы и ответы о CRM для учебного центра | ALIA',
      description:
        'Частые вопросы об ALIA: посещаемость, оплаты, заявки, группы, филиалы, безопасность и внедрение. Не нашли ответ — задайте вопрос.',
      label: 'Вопросы',
    },
    en: {
      title: 'FAQ — learning center CRM | ALIA',
      description:
        'Frequently asked questions about ALIA: attendance, payments, leads, groups, branches, security and rollout. Didn\'t find an answer — ask us.',
      label: 'FAQ',
    },
  },
  team: {
    uz: {
      title: "ALIA jamoasi — o'quv markaz CRM yaratuvchilari",
      description: "ALIA'ni yaratgan jamoa bilan tanishing: o'quv markazlari uchun CRM ustida ishlayotgan backend va frontend muhandislar.",
      label: 'Jamoa',
    },
    ru: {
      title: 'Команда ALIA — создатели CRM для учебных центров',
      description: 'Познакомьтесь с командой ALIA: backend- и frontend-инженеры, которые создают CRM для учебных центров.',
      label: 'Команда',
    },
    en: {
      title: 'The ALIA team — builders of a CRM for learning centers',
      description:
        'Meet the team behind ALIA: backend and frontend engineers building a CRM for learning centers.',
      label: 'Team',
    },
  },
  contact: {
    uz: {
      title: "Bog'lanish va bepul demo — ALIA o'quv markaz CRM",
      description:
        "ALIA bilan bog'laning: bepul demo so'rang, hamkorlik taklif qiling yoki savol qoldiring — jamoamiz siz bilan telefon orqali bog'lanadi.",
      label: "Bog'lanish",
    },
    ru: {
      title: 'Контакты и бесплатное демо — ALIA CRM для учебного центра',
      description:
        'Свяжитесь с ALIA: закажите бесплатное демо, предложите сотрудничество или задайте вопрос — команда перезвонит вам.',
      label: 'Контакты',
    },
    en: {
      title: 'Contact and free demo — ALIA learning center CRM',
      description:
        'Contact ALIA: request a free demo, propose a partnership or ask a question — our team will call you back.',
      label: 'Contact',
    },
  },
}

function withCyrillic(entry: Record<WrittenLocale, PageMeta>): Record<Locale, PageMeta> {
  return { ...entry, 'uz-cyrl': cyrillicDeep(entry.uz) }
}

export const PAGE_META = Object.fromEntries(
  Object.entries(WRITTEN).map(([key, entry]) => [key, withCyrillic(entry)]),
) as Record<PageKey, Record<Locale, PageMeta>>
