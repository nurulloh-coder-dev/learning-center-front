/**
 * Studiya alohida brauzer oynasida (tab) ochiladi. U yerda saqlangan vazifa ombor
 * oynasida darhol ko'rinsin: har saqlashdan keyin xabar yuboriladi, ombor uni olib
 * ro'yxatni qayta so'raydi. BroadcastChannel yo'q eski brauzerda — fokusdagi qayta yuklash qoladi.
 */
const CHANNEL = 'alia-homework'

export function notifyHomeworkChanged() {
    if (typeof BroadcastChannel === 'undefined') return
    const channel = new BroadcastChannel(CHANNEL)
    channel.postMessage('changed')
    channel.close()
}

export function onHomeworkChanged(listener: () => void): () => void {
    if (typeof BroadcastChannel === 'undefined') return () => {}
    const channel = new BroadcastChannel(CHANNEL)
    channel.onmessage = () => listener()
    return () => channel.close()
}
