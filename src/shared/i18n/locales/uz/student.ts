/**
 * O'quvchi paneli.
 *
 * O'zbekcha — HAQIQAT MANBAI. Yangi kalit avval shu yerga qo'shiladi,
 * keyin `ru/` va `en/` dagi shu nomli faylga.
 */
export const student = {
    'student.role': 'O‘quvchi',
    'student.attendance': 'Mening davomatim',
    'student.attendanceHint': 'Qatnashgan va qoldirgan darslaringiz.',
    'student.group': 'Mening guruhim',
    'student.groupHint': 'Guruh, o‘qituvchi va dars jadvali.',
    'student.notFound': 'O‘quvchi kartangiz topilmadi',
    'student.notFoundHint': 'Telefon raqamingiz bo‘yicha o‘quvchi yozuvi yo‘q. Administratorga murojaat qiling.',
    'student.noGroups': 'Sizda hali guruh yo‘q.',
    'student.noGroupsHint': 'Administrator sizni birorta guruhga biriktirmagan.',
    'student.attendanceSummary': 'Shu oyda {{total}} darsdan {{attended}} tasida qatnashdi.',
    'student.noAttendance': 'Bu oy uchun dars yozuvlari yo‘q.',
    'student.balance': 'Balansim',
    'student.balanceHint':
        'Manfiy son — qarzingiz borligini bildiradi. Nol — balans toza. Musbat son — sizda avans bor.',
    'student.levelLabel': 'Darajangiz',
    'student.groupLabel': 'Guruhingiz',
    'student.groupAttendanceSection': 'Guruhim va davomat',
    'student.infoSection': 'Ma’lumotlarim',
    'student.settingsSection': 'Sozlamalar',
    'student.settingsHint': 'Profil va parolni sozlamalar sahifasida o‘zgartirasiz.',
    'student.homework': 'Uy vazifasi',
    'student.homeworkEmpty': 'Hozircha uy vazifasi yo‘q',
    'student.homeworkProgress': '{{title}} vazifasi bo‘yicha natija',
    'student.homeworkStart': 'Boshlash',
    'student.homeworkDone': 'Bajarildi',
    'student.myGroups': 'Guruhlarim',
    'student.teacherLabel': 'O‘qituvchi',
    'student.roomLabel': 'Xona',
    'student.currentLesson': 'Hozirgi dars',
    'student.noLessonYet': 'hali boshlanmagan',
    'student.activeGroup': 'Hozir tanlangan',
    'student.switchGroup': 'Shu guruhga o‘tish',
} as const

export type StudentKeys = keyof typeof student
