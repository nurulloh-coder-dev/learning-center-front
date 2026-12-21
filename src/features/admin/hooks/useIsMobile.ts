import { useSyncExternalStore } from 'react'

/** Sidebar shu kenglikdan pastda drawer (Sheet) bo'lib ochiladi. */
const QUERY = '(max-width: 767px)'

/**
 * `useSyncExternalStore` — shadcn'ning asl `useEffect` + `setState` varianti
 * birinchi renderda noto'g'ri qiymat berib, keyin qayta chizardi.
 * `matchMedia` yo'q muhitda (jsdom testlari) — kompyuter deb olinadi.
 */
function subscribe(onChange: () => void) {
    if (typeof window.matchMedia !== 'function') return () => {}
    const mql = window.matchMedia(QUERY)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
}

function getSnapshot(): boolean {
    return typeof window.matchMedia === 'function' && window.matchMedia(QUERY).matches
}

export function useIsMobile(): boolean {
    return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
