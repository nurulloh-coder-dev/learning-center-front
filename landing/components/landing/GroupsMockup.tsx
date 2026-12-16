import { CalendarDays } from 'lucide-react'
import type { TourMock } from '@/data/translations'
import { MOCK_CARD, MOCK_TAG } from './mockupClasses'

// Ilovadagi guruh maydonlari: daraja, o'qituvchi, xona, toq/juft kunlar,
// vaqt, holat va o'quvchilar soni (maksimal son bilan).
const GROUPS = [
  { name: 'IELTS 4', level: 'B2', teacher: 'Aziza N.', room: '204', odd: true, time: '14:00–15:30', students: '12/14', ongoing: true },
  { name: 'General English 2', level: 'A2', teacher: 'Jasur T.', room: '101', odd: false, time: '09:00–10:30', students: '9/12', ongoing: true },
  { name: 'Kids 1', level: 'A1', teacher: 'Malika S.', room: '305', odd: true, time: '16:00–17:00', students: '6/10', ongoing: false },
]

export function GroupsMock({ m }: { m: TourMock }) {
  return (
    <div className='space-y-3 pt-2 animate-in fade-in duration-300'>
      <div className='flex items-center gap-2 text-xs font-bold text-neutral-200'>
        <CalendarDays className='h-3.5 w-3.5 text-blue-400' />
        <span>{m.groupsTitle}</span>
      </div>
      {GROUPS.map((group) => (
        <div key={group.name} className={`${MOCK_CARD} grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-3 sm:items-center`}>
          <div>
            <div className='text-xs font-bold text-white'>{group.name}</div>
            <div className='text-neutral-400'>
              {group.level} · {m.teacherLabel}: {group.teacher}
            </div>
          </div>
          <div className='text-neutral-300'>
            {group.odd ? m.oddDays : m.evenDays} · {group.time}
            <div className='text-neutral-500'>
              {m.roomLabel} {group.room}
            </div>
          </div>
          <div className='flex items-center justify-between gap-2 sm:justify-end'>
            <span className='text-neutral-300'>
              {group.students} {m.studentsLabel}
            </span>
            <span className={MOCK_TAG}>{group.ongoing ? m.groupOngoing : m.groupStarting}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
