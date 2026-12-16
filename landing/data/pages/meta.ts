import type { Locale } from '@/lib/i18n'
import type { PageKey } from '@/lib/routes'
import type { PageMeta } from './types'

// Title'da qidiriladigan so'z BOSHIDA turadi: Google sarlavhaning boshiga
// ko'proq e'tibor beradi, uzun sarlavha esa oxiridan qirqiladi.
export const PAGE_META: Record<PageKey, Record<Locale, PageMeta>> = {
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
  },
}
