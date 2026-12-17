import type { ProblemPageKey } from '@/lib/routes'
import type { ProblemPageContent } from './types'

// Har bir da'vo ilovadagi haqiqiy ekranga tayanadi (`src/features/*`).
// Ilovada yo'q narsa (SMS, onlayn to'lov, ota-onaga xabar) yozilmaydi —
// so'rashsa "hozircha yo'q" deb ochiq aytiladi.
export const PROBLEMS_UZ: Record<ProblemPageKey, ProblemPageContent> = {
  attendance: {
    badge: 'Davomat dasturi',
    h1: "Davomat qog'ozda yo'qolyaptimi? O'quv markaz uchun elektron davomat",
    intro:
      "Qog'oz jurnal yo'qoladi, o'qituvchi ma'lumotni kechikib beradi, oy oxirida kim necha dars qoldirganini sanash bir kun oladi. ALIA'da o'qituvchi davomatni darsning o'zida belgilaydi — administrator va o'quvchi uni darhol ko'radi.",
    mockupAlt:
      "ALIA davomat jadvali namunasi: guruhdagi to'rt o'quvchi, sakkiz dars kuni va har katakda keldi, kelmadi yoki sababli belgisi.",
    benefitsHeading: 'Elektron davomat nima beradi',
    benefits: [
      {
        title: 'Darsda bir necha bosish',
        text: "Har o'quvchi uchun keldi, kelmadi yoki sababli. Sababli bo'lsa — sababini ham yozib qo'yasiz.",
      },
      {
        title: "Oylik jadval o'zi tuziladi",
        text: "Guruh bo'yicha joriy oy va oldingi ikki oy jadvali. Xato belgilangan o'tgan darsni keyin tuzatish mumkin.",
      },
      {
        title: 'Chop etish va eksport',
        text: "Oylik davomat jurnalini chop etasiz yoki Excel'da ochiladigan faylga yuklab olasiz.",
      },
    ],
    sections: [
      {
        heading: "Qog'oz jurnalning muammosi nimada",
        paragraphs: [
          "Ko'p o'quv markazlarida davomat hali ham daftarda yoki o'qituvchining telefonidagi rasmda turadi. Jurnal bitta nusxada bo'ladi: o'qituvchi uni uyiga olib ketsa yoki yo'qotib qo'ysa, administrator oy oxirida hech narsa hisoblay olmaydi. Ma'lumotni keyin Excel'ga qayta yozish esa vaqt oladi va xato qo'shadi.",
          "Natijada markaz egasi qaysi guruhda o'quvchilar dars qoldirayotganini, kim o'qishni tashlab ketish arafasida turganini kech biladi — muammo to'lov to'xtagandagina ko'rinadi.",
        ],
      },
      {
        heading: "ALIA'da davomat qanday belgilanadi",
        paragraphs: [
          "O'qituvchi o'z paneliga kiradi va faqat o'z guruhlarini ko'radi. Guruhni ochganda oy bo'yicha jadval chiqadi: qatorlarda o'quvchilar, ustunlarda darslar. Katakni bosish keldi va kelmadi holatini almashtiradi, burchakdagi nuqta esa darsni sababli qiladi — masalan, «kasal» deb sababini yozasiz.",
          "Davomat saqlangach administrator uni darhol ko'radi: qayta qo'ng'iroq qilib so'rash yoki jurnalni kutish kerak emas. Tizim brauzerda ishlaydi va telefon ekraniga moslashgan, shuning uchun o'qituvchi alohida dastur o'rnatmaydi.",
        ],
      },
      {
        heading: 'Kim nimani ko‘radi',
        paragraphs: [
          "Har kim faqat o'ziga kerakli qismni ko'radi. O'qituvchi — o'z guruhlari davomatini, administrator — markazdagi guruhlarni, o'quvchi esa o'z kabinetida o'z davomatini oyma-oy ko'radi. Administratorga davomat bo'limiga kirish alohida ruxsat bilan beriladi.",
        ],
      },
      {
        heading: 'Oy oxiridagi hisobot',
        paragraphs: [
          "Jadvalda joriy oy, o'tgan oy va undan oldingi oy tanlanadi. Kerak bo'lsa davomat jurnalini tayyor shaklda chop etasiz: guruh nomi, oy, «+», «−» va «S» belgilari hamda o'qituvchi imzosi uchun joy bilan. Ma'lumotni faylga yuklab olib, Excel'da o'zingizga qulay hisob-kitob qilishingiz ham mumkin.",
        ],
      },
    ],
    faqs: [
      {
        q: "O'qituvchi davomatni telefondan belgilay oladimi?",
        a: "Ha. ALIA brauzerda ishlaydi va telefon ekraniga moslashgan — o'qituvchi hech narsa o'rnatmasdan, darsning o'zida belgilaydi.",
      },
      {
        q: "Xato belgilangan davomatni tuzatsa bo'ladimi?",
        a: "Ha. O'tgan darsni jadvalda qayta ochib, belgini o'zgartirish mumkin.",
      },
      {
        q: 'Sababli qoldirilgan darsni qanday belgilaymiz?',
        a: "Katak burchagidagi nuqtani bosib, sababini yozasiz (masalan, kasal yoki oilaviy sabab). Jadvalda u alohida belgi bilan ko'rinadi.",
      },
      {
        q: "Davomatni Excel'ga chiqarsa bo'ladimi?",
        a: "Ha. Oylik jadvalni Excel ochadigan CSV faylga yuklab olasiz yoki tayyor jurnal ko'rinishida chop etasiz.",
      },
    ],
    cardTitle: 'Davomat dasturi',
    cardText: "O'qituvchi darsda belgilaydi, oylik jadval va jurnal o'zi tayyor bo'ladi.",
  },
  payments: {
    badge: "To'lov nazorati",
    h1: "Kim qancha qarzdorligi noma'lummi? O'quvchilar to'lovini nazorat qilish",
    intro:
      "Naqd pul daftarda, o'tkazmalar chatda, kim qancha qarz — hech kim aniq bilmaydi. ALIA har bir o'quvchi uchun oylik hisob-faktura yuritadi va har bir to'lovni tarixi bilan saqlaydi.",
    mockupAlt:
      "ALIA to'lovlar bo'limi namunasi: oy bo'yicha to'langan, kutilayotgan va muddati o'tgan hisoblar soni hamda so'nggi to'lov harakatlari.",
    benefitsHeading: "To'lov nazorati nima beradi",
    benefits: [
      {
        title: 'Oylik hisob-fakturalar',
        text: "Har o'quvchi uchun guruh va oy bo'yicha hisob: to'langan, kutilmoqda yoki muddati o'tgan.",
      },
      {
        title: "To'lov va qaytarish tarixi",
        text: "To'lovni qabul qilasiz, kerak bo'lsa pulni sababi bilan qaytarasiz — har bir harakat tarixda qoladi.",
      },
      {
        title: 'Chek va eksport',
        text: "Har bir to'lovga chek chop etasiz, hisoblar ro'yxatini Excel'da ochiladigan faylga yuklab olasiz.",
      },
    ],
    sections: [
      {
        heading: 'Qarzdorlik qayerdan paydo bo‘ladi',
        paragraphs: [
          "Qarz ko'pincha yomon niyatdan emas, tartibsizlikdan paydo bo'ladi. To'lov bir administratorning daftarida, boshqasi Telegram'da qabul qilgan o'tkazmada, uchinchisi kassadagi qog'ozda turadi. Oy oxirida jamini solishtirib bo'lmaydi, o'quvchiga «qarzingiz bor» deyish uchun esa aniq raqam kerak.",
          "Bir necha oy o'tgach qarz kattalashadi, o'quvchi esa ketib qoladi — markaz pulni ham, o'quvchini ham yo'qotadi.",
        ],
      },
      {
        heading: "ALIA'da to'lov qanday qabul qilinadi",
        paragraphs: [
          "Administrator To'lovlar bo'limida o'quvchini ismi yoki telefoni bo'yicha qidiradi — uning hisob-fakturasi o'zi tanlanadi. Summani yozadi va to'lovni qabul qiladi. Shu zahoti chekni chop etish mumkin: unda o'quvchi, guruh va summa yoziladi.",
          "Pul qaytarilishi kerak bo'lsa, bu alohida amal: sababini yozasiz va qaytarish to'lovlar tarixida alohida ko'rinadi. Shu tariqa kassadagi pul bilan tizimdagi raqam bir-biriga mos turadi.",
        ],
      },
      {
        heading: 'Kim qarzdor — bir qarashda',
        paragraphs: [
          "Hisoblar ro'yxatini holat bo'yicha saralaysiz: to'langan, kutilmoqda yoki muddati o'tgan. Ism yoki telefon bo'yicha qidiruv ham bor. Kerakli ro'yxatni faylga yuklab olib, qo'ng'iroq qilish uchun ishlatish mumkin.",
          "Amalda bu shunday ishlaydi: oy boshida administrator ro'yxatni «Kutilmoqda» holati bo'yicha ochadi va hali to'lamaganlarga qo'ng'iroq qiladi. Muddati o'tgan hisoblar alohida ko'rinadi — ular bilan birinchi navbatda gaplashiladi. Shu tariqa qarz bir necha oyga cho'zilib ketmaydi.",
          "Oylik to'lov summasi kurs darajasida belgilanadi, shuning uchun har bir guruh uchun qayta yozib chiqish shart emas.",
        ],
      },
      {
        heading: 'O‘quvchi o‘z balansini ko‘radi',
        paragraphs: [
          "O'quvchi o'z kabinetida balansini ko'radi — qarzi bormi yoki oldindan to'laganmi. Bu administrator bilan bahsni kamaytiradi: raqam ikkala tomonda bir xil. To'lovlar bo'limiga kirish administratorga alohida ruxsat bilan beriladi.",
        ],
      },
    ],
    faqs: [
      {
        q: "Onlayn to'lov (Click, Payme) bormi?",
        a: "Hozircha yo'q. To'lovni administrator tizimga kiritadi — naqd, karta yoki o'tkazma bo'lishidan qat'i nazar. Tarix va chek shu yerda yuritiladi.",
      },
      {
        q: 'Pul qaytarilsa qanday yoziladi?',
        a: "Alohida «qaytarish» amali bilan, sababi ko'rsatiladi. U to'lovlar tarixida alohida qator bo'lib qoladi.",
      },
      {
        q: "O'quvchi qarzini o'zi ko'ra oladimi?",
        a: "Ha, o'z kabinetida balansini ko'radi: qarz yoki avans.",
      },
      {
        q: "Oylik to'lov summasi qayerda belgilanadi?",
        a: "Kurs darajasida. Shu darajadagi guruhlar uchun hisob-faktura shu summa asosida yuritiladi.",
      },
    ],
    cardTitle: "To'lov nazorati",
    cardText: "Oylik hisob-faktura, to'lov va qaytarish tarixi, chek va o'quvchi balansi.",
  },
  leads: {
    badge: 'Lidlar CRM',
    h1: "Arizalar Telegram va Instagram'da yo'qolyaptimi? O'quv markaz uchun lidlar CRM",
    intro:
      "Murojaat Direct'da qoladi, kimga qachon qo'ng'iroq qilish esdan chiqadi, nega yozilmagani noma'lum. ALIA'da har bir ariza doskada turadi — birinchi aloqadan o'qishga qabulgacha.",
    mockupAlt:
      "ALIA lidlar doskasi namunasi: Yangi, Keyinroq qo'ng'iroq, Qabul qilingan va Rad etilgan ustunlarida lid kartalari, manbasi va qo'ng'iroq vaqti bilan.",
    benefitsHeading: 'Lidlar CRM nima beradi',
    benefits: [
      {
        title: 'Lidlar doskasi',
        text: "To'rt ustun: Yangi, Keyinroq qo'ng'iroq, O'qishga qabul qilingan, Rad etilgan. Kartani sudrab o'tkazasiz.",
      },
      {
        title: "Ariza o'zi tushadi",
        text: "Markazingiz uchun forma havolasi va QR-kod: Instagram bio'si yoki Telegram'ga qo'yasiz, ariza «Yangi» bo'lib tushadi.",
      },
      {
        title: "Qo'ng'iroq eslatmasi",
        text: "Qo'ng'iroq kuni va soatini belgilaysiz — vaqti kelganda tizim eslatadi.",
      },
    ],
    sections: [
      {
        heading: 'Lidlar qayerda yo‘qoladi',
        paragraphs: [
          "Reklama ishlaydi, odamlar yozadi — lekin arizalar bir nechta joyga tarqab ketadi: Instagram Direct, Telegram, administratorning telefoni. Kimdir «keyinroq qo'ng'iroq qiling» deydi va unutiladi. Kimdir narx qimmatligi uchun ketadi, lekin buni hech kim yozib qo'ymaydi, shuning uchun markaz nima uchun o'quvchi yo'qotayotganini bilmaydi.",
        ],
      },
      {
        heading: 'Ariza o‘zi tushadi',
        paragraphs: [
          "Administrator Lidlar bo'limida markaz uchun ochiq forma havolasini yaratadi. Formada mijoz ismi, telefoni va qiziqqan kursini yozadi — boshqa hech narsa. Formaning sarlavhasi, izohi va unda ko'rinadigan kurslarni o'zingiz sozlaysiz.",
          "Havolani Instagram bio'siga, Telegram kanalga yoki saytga qo'yasiz; bosmaxona uchun QR-kodini yuklab olasiz. Ariza tushishi bilan lid «Yangi» ustunida paydo bo'ladi va qaysi manbadan kelgani ko'rinadi.",
        ],
      },
      {
        heading: 'Har bir lid bo‘yicha keyingi qadam',
        paragraphs: [
          "Mijoz «ertaga soat 15:00 da qo'ng'iroq qiling» desa, lidni «Keyinroq qo'ng'iroq» ustuniga o'tkazib, kun va soatni belgilaysiz. Vaqti kelganda tizim eslatadi. Lid kartasiga izoh yozish mumkin, kim oxirgi marta bog'langani va hozir kim gaplashayotgani ham ko'rinadi — ikki administrator bir mijozga ikki marta qo'ng'iroq qilmaydi.",
        ],
      },
      {
        heading: 'Rad etilsa — sababi bilan',
        paragraphs: [
          "Lid rad etilganda sabab tanlanadi: narx qimmat, jadval mos emas, manzil uzoq, boshqa markazni tanladi, javob bermadi, qiziqmaydi yoki boshqa. Vaqt o'tib bu ro'yxat sizga narx yoki jadvalda nimani o'zgartirish kerakligini ko'rsatadi.",
          "Mijoz rozi bo'lsa, lidni bir bosishda guruhga yozasiz — u o'quvchiga aylanadi va keyingi ish (davomat, to'lov) shu yerda davom etadi.",
        ],
      },
    ],
    faqs: [
      {
        q: "Instagram'dan lid qanday tushadi?",
        a: "Tizimda markazingiz uchun forma havolasini yaratib, uni Instagram bio'siga qo'yasiz. Mijoz formani to'ldiradi — lid avtomatik «Yangi» ustuniga tushadi.",
      },
      {
        q: 'Bir nechta administrator bir vaqtda ishlasa-chi?',
        a: "Lid kartasida hozir kim gaplashayotgani va kim oxirgi bog'langani ko'rinadi. Ikki kishi bir lidni bir vaqtda o'zgartirsa, tizim ogohlantiradi va ma'lumot ustma-ust yozilmaydi.",
      },
      {
        q: 'Bir raqamdan ikki marta ariza kelsa?',
        a: "Raqam allaqachon ro'yxatda bo'lsa, forma buni aytadi va takroriy lid yaratilmaydi.",
      },
      {
        q: "Lidlarni faqat ma'lum administrator ko'rishi mumkinmi?",
        a: "Ha. Lidlar bo'limiga kirish administratorga alohida ruxsat sifatida beriladi.",
      },
    ],
    cardTitle: 'Lidlar CRM',
    cardText: "Arizalar havola orqali o'zi tushadi, qo'ng'iroq eslatmasi va rad etish sababi bilan.",
  },
  groups: {
    badge: 'Guruhlar va jadval',
    h1: "Dars jadvali va guruhlar chalkashib ketyaptimi? Guruhlar va jadval bir joyda",
    intro:
      "Qaysi xonada qaysi guruh, qaysi o'qituvchi qachon dars beradi, guruhda nechta o'quvchi bor — bu ma'lumot jadvallar va chatlarga tarqab ketgan. ALIA'da kurslar, guruhlar, jadval va o'quvchilar bitta tizimda turadi.",
    mockupAlt:
      "ALIA guruhlar ro'yxati namunasi: guruh nomi, kurs darajasi, o'qituvchi, xona, toq yoki juft kunlar, dars vaqti va o'quvchilar soni.",
    benefitsHeading: 'Guruhlar bo‘limi nima beradi',
    benefits: [
      {
        title: 'Kurs darajalari',
        text: "Har bir kurs uchun darslar soni, davomiyligi (oy) va oylik to'lov bir marta belgilanadi.",
      },
      {
        title: 'Guruh jadvali',
        text: "Toq yoki juft kunlar, boshlanish va tugash vaqti, xona va o'qituvchi.",
      },
      {
        title: "O'quvchilarni biriktirish",
        text: "Guruhga o'quvchi qo'shish va chiqarish, guruh uchun eng ko'p o'quvchi sonini belgilash.",
      },
    ],
    sections: [
      {
        heading: 'Jadval nega chalkashadi',
        paragraphs: [
          "Markaz o'sgani sari guruhlar ko'payadi: bir xil kursning bir nechta guruhi, turli vaqtlar, turli xonalar. Jadval Excel'da bo'lsa, uni faqat bitta odam yangilaydi, qolganlar eski nusxa bilan ishlaydi. O'qituvchi o'z jadvalini chatdan qidiradi, o'quvchi esa qaysi kuni dars borligini administratordan so'raydi.",
        ],
      },
      {
        heading: 'Kurs darajasi — bir marta sozlanadi',
        paragraphs: [
          "Avval kurs darajalarini yaratasiz: nomi, darslar soni, necha oy davom etishi va oylik to'lovi. Guruh ochilganda unga daraja tanlanadi — darslar soni va to'lov qayta yozilmaydi. Darajalar tartib raqami bilan turadi, shuning uchun ro'yxat doim bir xil ketma-ketlikda ko'rinadi.",
        ],
      },
      {
        heading: 'Guruh: o‘qituvchi, xona, jadval',
        paragraphs: [
          "Har bir guruhga o'qituvchi, xona, boshlanish sanasi va jadval beriladi: toq yoki juft kunlar hamda dars boshlanish va tugash vaqti. Guruhning holati — boshlanmoqda, davom etmoqda yoki tugagan — ro'yxatda ko'rinib turadi. Guruh ichida darslar ro'yxati va har bir darsning holati bor.",
          "O'quvchilarni guruhga biriktirasiz yoki guruhdan chiqarasiz. Guruh uchun eng ko'p o'quvchi soni belgilansa, joy qolmaganini oldindan ko'rasiz.",
        ],
      },
      {
        heading: 'Har kim o‘z jadvalini ko‘radi',
        paragraphs: [
          "O'qituvchi o'z panelida faqat o'z guruhlarini ko'radi va davomatni shu yerdan belgilaydi. O'quvchi kabinetida guruhi, o'qituvchisi va dars vaqti turadi. Yangi markaz o'quvchi va o'qituvchilarni qo'lda kiritmasligi uchun ularni Excel yoki CSV fayldan import qilish mumkin.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Toq va juft kunlar bilan ishlaydimi?',
        a: "Ha. Guruh jadvalida toq yoki juft kunlar hamda dars boshlanish va tugash vaqti tanlanadi.",
      },
      {
        q: "O'quvchilarni Excel'dan import qilsa bo'ladimi?",
        a: "Ha. .xlsx yoki .csv faylni yuklaysiz, ustunlarni tasdiqlaysiz — bir martada 500 qatorgacha qo'shiladi. O'qituvchilar ham shunday import qilinadi.",
      },
      {
        q: "Bir o'qituvchida bir nechta guruh bo'lsa-chi?",
        a: "O'qituvchi o'z panelida barcha guruhlarini ko'radi va har biri uchun davomatni alohida belgilaydi.",
      },
      {
        q: 'Kurs darajasi nima uchun kerak?',
        a: "Daraja darslar soni, davomiyligi va oylik to'lovni bir marta belgilaydi. Shu darajadagi barcha guruhlar uni o'zi oladi.",
      },
    ],
    cardTitle: 'Guruhlar va jadval',
    cardText: "Kurs darajalari, guruh jadvali, xona va o'qituvchi, o'quvchilarni biriktirish.",
  },
}
