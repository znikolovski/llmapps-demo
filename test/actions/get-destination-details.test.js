const handler = require('../../actions/get-destination-details/index.js')

describe('get_destination_details handler', () => {
    test('content is an array of text blocks', async () => {
        const out = await handler({ name: 'Lofoten Islands: Arctic Surfing at the Top of the World' })
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) })
    })

    test('"Lofoten Islands" walk-through returns the adventure details', async () => {
        const out = await handler({ name: 'Lofoten Islands: Arctic Surfing at the Top of the World' })
        expect(out.content[0].text.length).toBeGreaterThan(0)
        expect(out.structuredContent.name).toBe('Lofoten Islands: Arctic Surfing at the Top of the World')
        expect(out.structuredContent.category).toBe('Surf')
        expect(out.structuredContent.description).toEqual(expect.any(String))
        expect(out.structuredContent.image_url).toEqual(expect.any(String))
    })

    test('matches on a partial name', async () => {
        const out = await handler({ name: 'Patagonia' })
        expect(out.structuredContent.name).toBe('W Circuit: 9 Days, 115 km — Patagonia')
        expect(out.structuredContent.category).toBe('Expedition')
    })

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({ name: 'Lofoten' })
        expect(typeof out.structuredContent).toBe('object')
        expect(Array.isArray(out.structuredContent)).toBe(false)
    })

    test('returns error message when required arg is missing', async () => {
        const out = await handler({})
        expect(out.content[0].text).toMatch(/name|provide/i)
        expect(out.structuredContent).toEqual({})
    })

    test('unknown adventure returns not-found with empty structuredContent', async () => {
        const out = await handler({ name: 'Nonexistent Voyage to Nowhere' })
        expect(out.content[0].text).toMatch(/no adventure found/i)
        expect(out.structuredContent).toEqual({})
    })
})
