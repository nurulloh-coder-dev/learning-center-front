import { useLayoutEffect } from 'react'

/**
 * Logotip palitrasini shu sahifa ochiq turganda yoqadi (`index.css` dagi
 * `data-palette="logo"`).
 *
 * Atribut sahifa konteynerida emas, `<html>` da: `Modal` `document.body` ga
 * portal qilinadi va konteyner ichida bo'lmaydi — oyna eski rangda qolardi.
 * `useLayoutEffect` — birinchi kadr eski ranglarda miltillab ketmasin.
 */
export function useLogoPalette() {
    useLayoutEffect(() => {
        const root = document.documentElement
        root.dataset.palette = 'logo'
        return () => {
            delete root.dataset.palette
        }
    }, [])
}
