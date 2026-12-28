import { useEffect, useState } from 'react'

/**
 * O'ng tomondagi qaysi blok (savol, sahifa, so'z) hozir ko'z oldida — chap tomondagi
 * ko'rinish shuni chizadi. Blok `data-block="<kalit>"` bilan belgilanadi.
 *
 * "Ko'z oldida" — aylantiriladigan maydonning yuqoridan ~25–35% oralig'iga tushgan blok:
 * o'qituvchi yuqoriga qaytsa, o'sha savol chapda paydo bo'ladi. Fokus ham faol qiladi
 * (`activate`), chunki qisqa oxirgi blok o'sha oraliqqa yetmasligi mumkin.
 */
export function useActiveBlock(keys: string[]) {
    // Callback ref (holat) — maydon qayta yaratilsa (bo'lim almashganda) kuzatuv ham yangilanadi.
    const [root, setRoot] = useState<HTMLDivElement | null>(null)
    const [active, setActiveState] = useState<{ key: string; index: number } | null>(null)
    // Saqlangach yangi bloklar server id'sini oladi (kalit o'zgaradi) — shunda o'sha o'rindagisi qoladi.
    const current = !active ? (keys[0] ?? null)
        : keys.includes(active.key) ? active.key
        : (keys[Math.min(active.index, keys.length - 1)] ?? null)
    const signature = keys.join('|')
    const setActive = (key: string) => setActiveState({ key, index: Math.max(0, keys.indexOf(key)) })

    useEffect(() => {
        if (!root || typeof IntersectionObserver === 'undefined') return
        const observer = new IntersectionObserver(
            (entries) => {
                const hit = entries.find((e) => e.isIntersecting)
                const key = hit && (hit.target as HTMLElement).dataset.block
                if (key) setActiveState({ key, index: Math.max(0, signature.split('|').indexOf(key)) })
            },
            { root, rootMargin: '-25% 0px -65% 0px' },
        )
        root.querySelectorAll('[data-block]').forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [root, signature])

    /** Blokni faol qilib, unga aylantiradi (yangi savol qo'shilganda, chapdagi ‹ › bosilganda). */
    function reveal(key: string) {
        setActive(key)
        // Kalitlar — `k12` yoki UUID, selektorda ekranlash shart emas. Yangi blok keyingi chizishda paydo bo'ladi — shuning uchun bir kadr kutamiz.
        requestAnimationFrame(() => {
            const el = root?.querySelector(`[data-block="${key}"]`)
            el?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
        })
    }

    return { setContainer: setRoot, active: current, activate: setActive, reveal }
}
