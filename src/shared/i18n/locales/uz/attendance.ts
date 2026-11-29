/**
 * Davomat ekrani.
 *
 * O'zbekcha — HAQIQAT MANBAI. Yangi kalit avval shu yerga qo'shiladi,
 * keyin `ru/` va `en/` dagi shu nomli faylga.
 */
export const attendance = {
    'attendance.title': 'Davomat',
    'attendance.backToDashboard': 'Panelga qaytish',
    'attendance.student': "O'quvchi",
    'attendance.noStudents': "Bu guruhda o'quvchi yo'q",
    'attendance.noStudentsHint': "Davomatni boshlash uchun guruhga o'quvchi qo'shing.",
    'attendance.noGroups': "Guruh yo'q",
    'attendance.noGroupsHint': "Davomat guruh bo'yicha olinadi — hozircha birorta guruh topilmadi.",
    'attendance.pastLessons': "{{count}} ta o'tgan dars",
    'attendance.monthFilter': 'Oy',
    'attendance.monthCurrent': 'Joriy oy',
    'attendance.monthPrevious': "O'tgan oy",
    'attendance.monthTwoAgo': '2 oy oldin',
    'attendance.finish': 'Davomatni yakunlash',
    'attendance.save': 'Saqlash',
    'attendance.submitting': 'Yuborilmoqda…',
    'attendance.lessonNumber': '{{number}}-dars',
    'attendance.forStudent': '{{name}} uchun davomat',
    'attendance.PRESENT': 'Keldi',
    'attendance.ABSENT': 'Kelmadi',
    'attendance.EXCUSED': 'Sababli',
    'attendance.addExcuse': '{{name}} uchun sabab yozish',
    'attendance.excuseReason': 'Sabab',
    'attendance.excusePlaceholder': 'Masalan: kasal, oilaviy sabab',
    'attendance.editPastLesson': '{{title}} darsini qayta tahrirlash',
    'attendance.hint': 'Kvadratni bossangiz keldi/kelmadi almashadi. Burchakdagi nuqta — sababli qilish.',
    'attendance.printJournal': 'Chop etish',
    'attendance.journalTitle': 'Davomat jurnali',
    'attendance.centerName': "O'QUV MARKAZI",
    'attendance.groupLabel': 'Guruh',
    'attendance.monthLabel': 'Oy',
    'attendance.teacherSignature': "O'qituvchi imzosi",
    'attendance.presentSymbol': '+',
    'attendance.absentSymbol': '−',
    'attendance.excusedSymbol': 'S',
    'attendance.legend': "Belgilar: '+' — keldi, '−' — kelmadi, 'S' — sababli",
} as const

export type AttendanceKeys = keyof typeof attendance
