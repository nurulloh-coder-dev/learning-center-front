import { describe, expect, it } from 'vitest'
import { isContactedByMe } from './contacting'

describe('isContactedByMe', () => {
    it('ism mos kelsa va suhbat davom etsa — meniki', () => {
        expect(isContactedByMe({ contacting: true, lastContactedBy: 'Harry Kane' }, 'Harry Kane')).toBe(true)
    })

    it('boshqa xodim gaplashyapti — meniki emas', () => {
        expect(isContactedByMe({ contacting: true, lastContactedBy: 'Harry Kane' }, 'Ali Valiyev')).toBe(false)
    })

    it('suhbat tugagan yoki ism noma’lum — meniki emas', () => {
        expect(isContactedByMe({ contacting: false, lastContactedBy: 'Harry Kane' }, 'Harry Kane')).toBe(false)
        expect(isContactedByMe({ contacting: true, lastContactedBy: 'Harry Kane' }, undefined)).toBe(false)
        expect(isContactedByMe({ contacting: true, lastContactedBy: null }, 'Harry Kane')).toBe(false)
    })
})
