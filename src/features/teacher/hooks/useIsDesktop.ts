import { useSyncExternalStore } from 'react'

/** `lg` — undan torida menyu drawer bo'lib ochiladi (`AppShell` dagi chegara bilan bir xil). */
const QUERY = '(min-width: 1024px)'

function subscribe(onChange: () => void) {
    if (typeof window.matchMedia !== 'function') return () => {}
    const query = window.matchMedia(QUERY)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
}

/** `matchMedia` yo'q muhitda (jsdom testlari) kompyuter deb olinadi. */
function getSnapshot(): boolean {
    return typeof window.matchMedia !== 'function' || window.matchMedia(QUERY).matches
}

export function useIsDesktop(): boolean {
    return useSyncExternalStore(subscribe, getSnapshot, () => true)
}
