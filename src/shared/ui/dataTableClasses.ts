export const dataTableClasses = {
    // Soya `wrapper` ga bog'lanadi, aylanadigan `container` ga EMAS: aylanuvchi
    // element ichidagi `absolute` kontent bilan birga suriladi va jadval
    // o'rtasiga borib matnni xiralashtiradi (2026-10-01, 375px da o'lchangan).
    wrapper: 'relative mb-4',
    // Jadval karta (`Panel`) ichida turadi — yopiq fonlari ham karta foni.
    container: 'overflow-x-auto',
    scrollFade:
        'pointer-events-none absolute inset-y-px right-px w-6 bg-gradient-to-l from-surface-card/80 to-transparent sm:hidden',
    table: 'w-full border-collapse text-sm',
    headerCell:
        'px-3 py-2 text-left text-xs font-medium whitespace-nowrap text-fg-muted',
    // Fon alohida: qotirilgan ustunda yopiq fon kerak va ikki `bg-*` bir joyda to'qnashmasin (13-qoida).
    headerBg: 'bg-surface-card',
    // Qatorlar orasida yupqa chiziq — ramkasiz jadvalda qatorni ko'z bilan
    // kuzatishga yordam beradi (o'qituvchi panelidagi jadval bilan bir xil).
    row: 'group border-t border-border-base transition-colors duration-150 hover:bg-surface-hover',
    // h-11 = 44px qator (DESIGN.md); avatarli qatorda ham o'sha balandlik qoladi.
    cell: 'h-11 px-3 py-1.5 whitespace-nowrap text-fg',
    // Telefonda jadval yon tomonga surilganda birinchi ustun (nom) ko'rinib tursin.
    // Fon yopiq (shaffof emas), aks holda ostidagi matn ko'rinib qoladi.
    stickyHeader: 'sticky left-0 z-10 border-r border-border-base bg-surface-card',
    stickyCell:
        'sticky left-0 z-10 border-r border-border-base bg-surface-card transition-colors duration-150 group-hover:bg-surface-hover',
    stateCell: 'px-3 py-8 text-center text-fg-faint',
    actions: 'flex justify-end gap-2',
} as const
