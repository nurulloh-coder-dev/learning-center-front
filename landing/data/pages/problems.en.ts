import type { ProblemPageKey } from '@/lib/routes'
import type { ProblemPageContent } from './types'

// Translation of `problems.uz.ts` (the Uzbek version is the source of truth).
export const PROBLEMS_EN: Record<ProblemPageKey, ProblemPageContent> = {
  attendance: {
    badge: 'Attendance software',
    h1: 'Attendance lost in a paper register? Electronic attendance for learning centers',
    intro:
      'Paper registers get lost, teachers hand in data late, and counting missed classes at the end of the month takes a whole day. In ALIA the teacher marks attendance during the class itself — the administrator and the student see it right away.',
    mockupAlt:
      'Sample ALIA attendance table: four students of a group, eight class days and a present, absent or excused mark in every cell.',
    benefitsHeading: 'What electronic attendance gives you',
    benefits: [
      {
        title: 'A few taps in class',
        text: 'Present, absent or excused for every student. For an excused absence you can also write the reason.',
      },
      {
        title: 'The monthly table builds itself',
        text: 'A table per group for the current month and the two before it. A wrong mark in a past class can be fixed later.',
      },
      {
        title: 'Print and export',
        text: 'Print the monthly attendance register or download it as a file that opens in Excel.',
      },
    ],
    sections: [
      {
        heading: 'What is wrong with a paper register',
        paragraphs: [
          "In many learning centers attendance still lives in a notebook or in a photo on the teacher's phone. The register exists in a single copy: if the teacher takes it home or loses it, the administrator cannot count anything at the end of the month. Copying the data into Excel later takes time and adds mistakes.",
          'As a result, the owner learns too late which groups are missing classes and who is about to drop out — the problem only becomes visible when payments stop.',
        ],
      },
      {
        heading: 'How attendance is marked in ALIA',
        paragraphs: [
          'The teacher signs in to their own panel and sees only their groups. Opening a group shows a table for the month: students in rows, classes in columns. Tapping a cell switches between present and absent, and the dot in the corner makes the absence excused — for example, with the reason “ill”.',
          'Once attendance is saved, the administrator sees it immediately: no need to call and ask or wait for the register. The system runs in the browser and is adapted to phone screens, so the teacher does not install anything.',
        ],
      },
      {
        heading: 'Who sees what',
        paragraphs: [
          "Everyone sees only the part they need. The teacher sees their own groups' attendance, the administrator sees the center's groups, and the student sees their own attendance month by month in their personal account. An administrator gets access to the attendance section through a separate permission.",
        ],
      },
      {
        heading: 'The end-of-month report',
        paragraphs: [
          'In the table you choose the current month, the previous month or the one before it. When needed, you print the attendance register in a ready format: group name, month, the “+”, “−” and “S” marks and a place for the teacher’s signature. You can also download the data as a file and do your own calculations in Excel.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a teacher mark attendance from a phone?',
        a: 'Yes. ALIA runs in the browser and is adapted to phone screens — the teacher marks attendance during class without installing anything.',
      },
      {
        q: 'Can a wrong mark be corrected?',
        a: 'Yes. A past class can be reopened in the table and its mark changed.',
      },
      {
        q: 'How do we mark an excused absence?',
        a: 'Tap the dot in the corner of the cell and write the reason (for example, illness or family reasons). In the table it shows with a separate mark.',
      },
      {
        q: 'Can attendance be exported to Excel?',
        a: 'Yes. Download the monthly table as a CSV file that opens in Excel, or print it as a ready register.',
      },
    ],
    cardTitle: 'Attendance software',
    cardText: 'Teachers mark attendance in class; the monthly table and register are ready by themselves.',
  },
  payments: {
    badge: 'Payment tracking',
    h1: "Don't know who owes how much? Student payment tracking",
    intro:
      'Cash is written in a notebook, transfers sit in a chat, and nobody knows exactly who owes what. ALIA keeps a monthly invoice for every student and stores every payment with its history.',
    mockupAlt:
      'Sample ALIA payments section: the number of paid, pending and overdue invoices for the month and the latest payment operations.',
    benefitsHeading: 'What payment tracking gives you',
    benefits: [
      {
        title: 'Monthly invoices',
        text: 'An invoice for every student by group and month: paid, pending or overdue.',
      },
      {
        title: 'Payment and refund history',
        text: 'Accept payments and, when needed, refund money with a reason — every action stays in the history.',
      },
      {
        title: 'Receipts and export',
        text: 'Print a receipt for every payment and download the invoice list as a file that opens in Excel.',
      },
    ],
    sections: [
      {
        heading: 'Where debts come from',
        paragraphs: [
          "Debts usually come from disorder, not bad intent. One payment is in an administrator's notebook, another is a transfer accepted in Telegram, a third is on a slip of paper at the cash desk. At the end of the month the totals do not match, and to tell a student “you owe money” you need an exact figure.",
          'A few months later the debt has grown and the student leaves — the center loses both the money and the student.',
        ],
      },
      {
        heading: 'How a payment is accepted in ALIA',
        paragraphs: [
          "In the Payments section the administrator searches for a student by name or phone — the student's invoice is selected automatically. They enter the amount and accept the payment. A receipt can be printed right away: it shows the student, the group and the amount.",
          'If money has to be returned, that is a separate action: you write the reason, and the refund shows separately in the payment history. This way the cash in the drawer and the figure in the system match.',
        ],
      },
      {
        heading: 'Who owes money — at a glance',
        paragraphs: [
          'The invoice list is filtered by status: paid, pending or overdue. There is also search by name or phone. You can download the list you need as a file and use it for calls.',
          'In practice it works like this: at the start of the month the administrator opens the list with the “Pending” status and calls those who have not paid yet. Overdue invoices are shown separately — those are the first conversations to have. This way a debt does not stretch over several months.',
          'The monthly fee is set at the course level, so you do not have to type it again for every group.',
        ],
      },
      {
        heading: 'Students see their own balance',
        paragraphs: [
          'Students see their balance in their personal account — whether they owe money or have paid in advance. This reduces arguments with the administrator: both sides see the same figure. An administrator gets access to payments through a separate permission.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there online payment (Click, Payme)?',
        a: 'Not yet. The administrator records the payment in the system — whether it was cash, card or transfer. The history and receipts are kept here.',
      },
      {
        q: 'How is a refund recorded?',
        a: 'With a separate “refund” action and a reason. It stays as a separate line in the payment history.',
      },
      {
        q: 'Can a student see their own debt?',
        a: 'Yes, their personal account shows the balance: debt or prepayment.',
      },
      {
        q: 'Where is the monthly fee set?',
        a: 'At the course level. Invoices for groups of that level are based on this amount.',
      },
    ],
    cardTitle: 'Payment tracking',
    cardText: 'Monthly invoices, payment and refund history, receipts and student balance.',
  },
  leads: {
    badge: 'Lead CRM',
    h1: 'Enquiries getting lost in Telegram and Instagram? A lead CRM for learning centers',
    intro:
      "An enquiry stays in Direct, nobody remembers whom to call back and when, and it is unknown why a person did not sign up. In ALIA every enquiry sits on a board — from the first contact to enrolment.",
    mockupAlt:
      'Sample ALIA lead board: lead cards in the New, Call later, Enrolled and Rejected columns, with source and call time.',
    benefitsHeading: 'What a lead CRM gives you',
    benefits: [
      {
        title: 'Lead board',
        text: 'Four columns: New, Call later, Enrolled, Rejected. Cards are moved by dragging.',
      },
      {
        title: 'Enquiries arrive by themselves',
        text: "A form link and QR code for your center: put it in your Instagram bio or Telegram, and the enquiry arrives as “New”.",
      },
      {
        title: 'Call reminders',
        text: 'Set the day and time of the call — when the time comes, the system reminds you.',
      },
    ],
    sections: [
      {
        heading: 'Where leads get lost',
        paragraphs: [
          "Ads work and people write — but enquiries scatter across several places: Instagram Direct, Telegram, the administrator's phone. Someone asks to be called back later and is forgotten. Someone leaves because of the price, but nobody writes it down, so the center does not know why it is losing students.",
        ],
      },
      {
        heading: 'Enquiries arrive by themselves',
        paragraphs: [
          "In the Leads section the administrator creates a public form link for the center. In the form the client writes their name, phone and the course they are interested in — nothing else. You set the form's title, description and the courses shown in it yourself.",
          'Put the link in your Instagram bio, a Telegram channel or on a website; download its QR code for print. As soon as an enquiry arrives, the lead appears in the “New” column and you can see which source it came from.',
        ],
      },
      {
        heading: 'The next step for every lead',
        paragraphs: [
          'If the client asks to be called tomorrow at 15:00, move the lead to the “Call later” column and set the day and time. When the time comes, the system reminds you. You can add a note to the lead card, and you can see who contacted the client last and who is talking to them right now — two administrators will not call the same client twice.',
        ],
      },
      {
        heading: 'Rejected — with a reason',
        paragraphs: [
          'When a lead is rejected, a reason is chosen: too expensive, schedule does not fit, too far, chose another center, did not answer, not interested or other. Over time this list shows what to change in your prices or schedule.',
          'If the client agrees, you enrol the lead into a group with one click — they become a student, and further work (attendance, payments) continues right here.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How does a lead arrive from Instagram?',
        a: 'Create a form link for your center in the system and put it in your Instagram bio. The client fills in the form — the lead automatically lands in the “New” column.',
      },
      {
        q: 'What if several administrators work at the same time?',
        a: 'The lead card shows who is talking to the client now and who contacted them last. If two people change the same lead at the same time, the system warns them and the data is not overwritten.',
      },
      {
        q: 'What if two enquiries come from the same number?',
        a: 'If the number is already on the list, the form says so and no duplicate lead is created.',
      },
      {
        q: 'Can only some administrators see leads?',
        a: 'Yes. Access to the Leads section is given to an administrator as a separate permission.',
      },
    ],
    cardTitle: 'Lead CRM',
    cardText: 'Enquiries arrive by link on their own, with call reminders and rejection reasons.',
  },
  groups: {
    badge: 'Groups and schedule',
    h1: 'Class schedule and groups in a mess? Groups and schedule in one place',
    intro:
      'Which group is in which room, when each teacher has a class, how many students a group has — this information is scattered across spreadsheets and chats. In ALIA courses, groups, the schedule and students live in one system.',
    mockupAlt:
      'Sample ALIA group list: group name, course level, teacher, room, odd or even days, class time and number of students.',
    benefitsHeading: 'What the groups section gives you',
    benefits: [
      {
        title: 'Course levels',
        text: 'For every course the number of lessons, its duration (in months) and the monthly fee are set once.',
      },
      {
        title: 'Group schedule',
        text: 'Odd or even days, start and end time, room and teacher.',
      },
      {
        title: 'Adding students',
        text: 'Add students to a group or remove them, and set the maximum number of students in a group.',
      },
    ],
    sections: [
      {
        heading: 'Why the schedule gets messy',
        paragraphs: [
          'As a center grows, so does the number of groups: several groups of the same course, different times, different rooms. If the schedule is in Excel, only one person updates it while everyone else works with an old copy. The teacher looks for their schedule in a chat, and the student asks the administrator which days the classes are on.',
        ],
      },
      {
        heading: 'A course level is set up once',
        paragraphs: [
          'First you create course levels: name, number of lessons, how many months the course lasts and the monthly fee. When a group is opened, a level is chosen for it — the number of lessons and the fee are not typed again. Levels have an order number, so the list always appears in the same sequence.',
        ],
      },
      {
        heading: 'A group: teacher, room, schedule',
        paragraphs: [
          "Every group gets a teacher, a room, a start date and a schedule: odd or even days and the class start and end time. The group's status — starting, ongoing or completed — is visible in the list. Inside a group there is a list of lessons and the status of each lesson.",
          'You add students to a group or remove them from it. If a maximum number of students is set for the group, you see in advance that there are no places left.',
        ],
      },
      {
        heading: 'Everyone sees their own schedule',
        paragraphs: [
          "Teachers see only their own groups in their panel and mark attendance from there. A student's personal account shows their group, teacher and class time. So that a new center does not have to enter students and teachers by hand, they can be imported from an Excel or CSV file.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Does it support odd and even days?',
        a: 'Yes. In the group schedule you choose odd or even days and the class start and end time.',
      },
      {
        q: 'Can students be imported from Excel?',
        a: 'Yes. Upload an .xlsx or .csv file and confirm the columns — up to 500 rows are added at once. Teachers are imported the same way.',
      },
      {
        q: 'What if a teacher has several groups?',
        a: 'The teacher sees all their groups in their panel and marks attendance for each one separately.',
      },
      {
        q: 'Why is a course level needed?',
        a: 'A level sets the number of lessons, the duration and the monthly fee once. All groups of that level take them automatically.',
      },
    ],
    cardTitle: 'Groups and schedule',
    cardText: 'Course levels, group schedule, room and teacher, adding students to groups.',
  },
}
