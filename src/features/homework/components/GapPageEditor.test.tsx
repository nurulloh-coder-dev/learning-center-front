import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { emptyGapPage, validateDraft, type GapPageDraft } from '../lib/contentDraft'
import { GapPageEditor } from './GapPageEditor'

let latest: GapPageDraft
function Harness({ text = '' }: { text?: string }) {
    const [page, setPage] = useState(() => emptyGapPage(text))
    const errors = validateDraft({ key: 'c', type: 'GAP_FILLING', id: null, pages: [page] })
    return <GapPageEditor page={page} index={0} count={1} errors={errors} onChange={(next) => { latest = next; setPage(next) }} onMove={() => {}} />
}

describe('GapPageEditor', () => {
    it('yozilgan matndan so‘zni tanlab yoziladigan bo‘shliq qiladi — ichki belgilar ko‘rinmaydi', async () => {
        renderWithProviders(<Harness />)
        await userEvent.type(screen.getByRole('textbox', { name: '1-sahifa matni' }), 'We eat apples.')
        await userEvent.click(screen.getByRole('button', { name: /Yoziladigan bo‘shliq/ }))
        await userEvent.click(screen.getByRole('button', { name: 'apples' }))

        expect(latest.text).toBe('We eat [!apples!].')
        expect(screen.queryByText(/\[!/)).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: '1-bo‘shliq (yoziladigan): apples' })).toBeInTheDocument()
    })

    it('tanlanadigan bo‘shliqda boshqa variant so‘raydi, jami 3 tagacha', async () => {
        renderWithProviders(<Harness text="I go home." />)
        await userEvent.click(screen.getByRole('button', { name: /Tanlanadigan bo‘shliq/ }))
        await userEvent.click(screen.getByRole('button', { name: 'go' }))

        // Variantsiz tanlov — xato, matnida ichki belgi yo'q.
        expect(screen.getByText('“go” tanlovida to‘g‘ri javobdan tashqari kamida bitta variant yozing')).toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: /Variant qo‘shish/ }))
        await userEvent.type(screen.getByRole('textbox', { name: '1-boshqa variant' }), 'went')
        await userEvent.click(screen.getByRole('button', { name: /Variant qo‘shish/ }))
        await userEvent.type(screen.getByRole('textbox', { name: '2-boshqa variant' }), 'gone')

        expect(screen.queryByRole('button', { name: /Variant qo‘shish/ })).not.toBeInTheDocument()
        expect(screen.getByText('Ko‘pi bilan 3 ta variant')).toBeInTheDocument()
        expect(latest.text).toMatch(/^I \[\?[^?]*go\*[^?]*\?] home\.$/)
        expect(latest.text.split('|')).toHaveLength(3)
    })

    it('so‘zlar banki yonida izoh bor', async () => {
        renderWithProviders(<Harness text="a [!b!]" />)
        expect(screen.getByRole('tooltip', { hidden: true })).toHaveTextContent(/aralashtirilib/)
        await userEvent.click(screen.getByRole('button', { name: 'So‘zlar banki nima?' }))
        expect(screen.getByRole('tooltip')).toBeVisible()
    })
})
